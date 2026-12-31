"""Generate README GIFs and PNG posters without overwriting unrelated demos.

--input uses the original 2520x1680 recording for the retained hover demo.
--recordings takes a directory of trimmed, browser-content-only MKV clips.
"""
import argparse
import json
import shutil
import subprocess
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "docs/assets"
DEMOS = [
    {"name": "hover-guide", "size": (960, 540), "poster": 3.2, "clips": [
        (17.2, 19.0, (0, 180, 1520, 855), 0.0),
        (95.4, 100.5, (0, 180, 1520, 855), 0.6),
    ]},
    {"name": "release-assets", "size": (1080, 720), "poster": 3.0},
    {"name": "find-project", "size": (1080, 720), "poster": 6.8},
    {"name": "issue-feedback", "size": (1080, 720), "poster": 4.0},
]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--input", type=Path, help="Original recording for hover-guide only")
    group.add_argument("--recordings", type=Path, help="Directory of trimmed MKV demos")
    parser.add_argument("--ffmpeg", help="Optional path to an existing FFmpeg")
    args = parser.parse_args()
    if args.input:
        inputs = {"hover-guide": args.input.resolve(strict=True)}
    else:
        inputs = {
            demo["name"]: (args.recordings / f"{demo['name']}.mkv").resolve(strict=True)
            for demo in DEMOS if "clips" not in demo
        }
    ffmpeg = args.ffmpeg or shutil.which("ffmpeg")
    if not ffmpeg:
        import imageio_ffmpeg
        ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    OUT.mkdir(parents=True, exist_ok=True)

    def run(*command):
        result = subprocess.run([ffmpeg, "-hide_banner", "-y", *map(str, command)],
                                capture_output=True, encoding="utf-8", errors="replace")
        if result.returncode:
            raise RuntimeError(result.stderr[-5000:])

    manifest = OUT / "demos.json"
    previous = json.loads(manifest.read_text(encoding="utf-8")) if manifest.exists() else []
    report = {item["name"]: item for item in previous}
    with tempfile.TemporaryDirectory(prefix="github-guide-gifs-") as directory:
        temp = Path(directory)
        for demo in DEMOS:
            if demo["name"] not in inputs:
                continue
            source = inputs[demo["name"]]
            width, height = demo["size"]
            parts = []
            for index, (start, end, crop, hold) in enumerate(demo.get("clips", [])):
                x, y, w, h = crop
                path = temp / f"{demo['name']}-{index}.mp4"
                vf = (f"crop={w}:{h}:{x}:{y},setpts=PTS-STARTPTS,"
                      f"scale={width}:{height}:force_original_aspect_ratio=decrease:flags=lanczos,"
                      f"pad={width}:{height}:(ow-iw)/2:(oh-ih)/2:color=0x0D1117,"
                      f"setsar=1,fps=12,tpad=stop_mode=clone:stop_duration={hold}")
                run("-ss", start, "-t", end-start, "-i", source, "-an", "-vf", vf,
                    "-c:v", "libx264", "-preset", "fast", "-crf", 16,
                    "-threads", 4, "-pix_fmt", "yuv420p", path)
                parts.append(path)
            master = source
            if parts:
                playlist = temp / f"{demo['name']}.txt"
                playlist.write_text("\n".join(f"file '{p.name}'" for p in parts), encoding="utf-8")
                master = temp / f"{demo['name']}.mp4"
                run("-f", "concat", "-i", playlist, "-an", "-c:v", "copy", master)
            gif = OUT / f"{demo['name']}.gif"
            # A palette per demo preserves the white UI and colored callouts while
            # keeping the repository small. GIF timing: 8/8/9 centiseconds at 12fps.
            scale = (f"scale={width}:{height}:force_original_aspect_ratio=decrease:flags=lanczos,"
                     f"pad={width}:{height}:(ow-iw)/2:(oh-ih)/2:color=white,setsar=1")
            palette = "max_colors=128:stats_mode=diff" if parts else "stats_mode=full"
            filters = (f"[0:v]fps=12,{scale},split[a][b];[a]palettegen={palette}[p];"
                       "[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle")
            run("-i", master, "-an", "-filter_complex_threads", 1,
                "-filter_complex", filters, "-loop", 0, gif)
            poster = OUT / f"{demo['name']}.png"
            run("-ss", demo["poster"], "-i", master, "-vf", scale, "-frames:v", 1, poster)
            item = {"name": demo["name"], "width": width, "height": height,
                    "fps": 12, "bytes": gif.stat().st_size}
            if parts:
                item["source_clips"] = demo["clips"]
            else:
                item["source"] = source.name
            report[demo["name"]] = item
            print(f"{gif.name}: {gif.stat().st_size / 1024:.0f} KiB", flush=True)
    current = [report[d["name"]] for d in DEMOS if d["name"] in report]
    manifest.write_text(json.dumps(current, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
