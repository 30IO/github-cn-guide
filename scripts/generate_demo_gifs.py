"""Generate the README demos from the original 2520x1680, 30fps recording.

python -m pip install imageio-ffmpeg
python scripts/generate_demo_gifs.py --input "recording.mkv"

All clips omit browser search/address bars and the system taskbar. Source audio
is discarded. Temporary files stay outside the repository; only GIFs and PNG
posters are written to docs/assets. No video source is uploaded or committed.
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
    {"name": "release-assets", "size": (960, 540), "poster": 2.5, "clips": [
        (138.2, 145.4, (450, 760, 1440, 810), 0.8),
    ]},
    {"name": "readme-hint", "size": (960, 540), "poster": 2.6, "clips": [
        (151.8, 157.8, (0, 220, 1600, 900), 0.6),
    ]},
    {"name": "beginner-panel", "size": (600, 640), "poster": 1.4, "clips": [
        (149.2, 150.2, (1780, 780, 740, 790), 1.2),
        (103.3, 105.0, (1780, 780, 740, 790), 1.2),
    ]},
]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, required=True)
    parser.add_argument("--ffmpeg", help="Optional path to an existing FFmpeg")
    args = parser.parse_args()
    source = args.input.resolve(strict=True)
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

    report = []
    with tempfile.TemporaryDirectory(prefix="github-guide-gifs-") as directory:
        temp = Path(directory)
        for demo in DEMOS:
            width, height = demo["size"]
            parts = []
            for index, (start, end, crop, hold) in enumerate(demo["clips"]):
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
            playlist = temp / f"{demo['name']}.txt"
            playlist.write_text("\n".join("file '" + str(p).replace('\\', '/') + "'" for p in parts), encoding="utf-8")
            master = temp / f"{demo['name']}.mp4"
            run("-f", "concat", "-safe", 0, "-i", playlist, "-an", "-c:v", "copy", master)
            gif = OUT / f"{demo['name']}.gif"
            # A palette per demo preserves the white UI and colored callouts while
            # keeping the repository small. GIF timing: 8/8/9 centiseconds at 12fps.
            filters = "[0:v]split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle"
            run("-i", master, "-an", "-filter_complex_threads", 1,
                "-filter_complex", filters, "-loop", 0, gif)
            poster = OUT / f"{demo['name']}.png"
            run("-ss", demo["poster"], "-i", master, "-frames:v", 1, poster)
            item = {"name": demo["name"], "width": width, "height": height,
                    "fps": 12, "bytes": gif.stat().st_size, "source_clips": demo["clips"]}
            report.append(item)
            print(f"{gif.name}: {gif.stat().st_size / 1024:.0f} KiB", flush=True)
    (OUT / "demos.json").write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
