// Classify only the published filename. Package contents and hardware are unknown.
function githubGuideReleaseFile(filename, platform) {
  const name = filename.toLowerCase();
  const tokens = new Set(name.split(/[^a-z0-9]+/));
  const has = (...words) => words.some(word => tokens.has(word));
  const term = (chinese, summary, detail = "") => ({
    english: filename, chinese, summary, detail, labels: []
  });
  if (/\.(sha\d+(?:sum)?|md5|sig|asc|minisig|blockmap)$/.test(name) || /^(sha\d+sums|checksums?)(\.|$)/.test(name)) {
    return term("可能是校验或签名附件", "文件名指向校验、签名或更新元数据。要安装软件，请找同版本的程序包。");
  }
  if (has("source", "sources", "src") && /\.(zip|gz|xz|bz2|tar|zst)$/.test(name)) {
    return term("可能是源码包", "文件名带有源码标记。如果想直接使用软件，请查找作者提供的程序包。");
  }
  if (has("symbols", "debuginfo", "debugsymbols") || /\.pdb$/.test(name)) {
    return term("可能是调试附件", "文件名含调试符号标记。这类附件通常用于排查问题。");
  }
  const format = name.match(/\.tar\.(?:gz|xz|bz2|zst)$/)?.[0].slice(1)
    ?? (name.includes(".") ? name.split(".").at(-1) : "");
  const windows = has("windows", "win", "win32", "win64");
  const mac = has("mac", "macos", "osx", "darwin");
  const formatSystem = {
    exe: "Windows", msi: "Windows", msix: "Windows", msixbundle: "Windows",
    dmg: "macOS", deb: "Linux", rpm: "Linux", appimage: "Linux", apk: "Android"
  };
  const markers = [windows && "Windows", mac && "macOS", has("linux") && "Linux", has("android") && "Android"].filter(Boolean);
  const byExtension = Object.hasOwn(formatSystem, format) ? formatSystem[format] : "";
  const systems = [...new Set([...markers, byExtension].filter(Boolean))];
  const system = systems.length === 1 ? systems[0] : "";
  const cpu = [];
  if (has("arm64", "aarch64")) cpu.push("ARM64");
  const hasX86_64 = /(?:^|[^a-z0-9])x86[_-]64(?:$|[^a-z0-9])/.test(name);
  if (has("x64", "amd64") || hasX86_64) cpu.push("x64");
  if (has("i386", "i686", "ia32") || (!hasX86_64 && has("x86"))) cpu.push("x86（32 位）");
  if (has("armv7", "armhf")) cpu.push("32 位 ARM");
  const universal = system === "macOS" && has("universal2");
  const arch = universal ? "Intel 和 Apple 芯片" : cpu.length === 1 ? cpu[0] : "";
  const formats = {
    exe: "可执行文件扩展名", msi: "安装包扩展名", msix: "安装包扩展名", msixbundle: "安装包扩展名",
    dmg: "磁盘映像扩展名", pkg: "PKG 软件包扩展名", appimage: "AppImage 扩展名",
    deb: "Debian 系软件包扩展名", rpm: "RPM 软件包扩展名", apk: "Android 软件包扩展名",
    zip: "压缩包", gz: "压缩包", xz: "压缩包", bz2: "压缩包", zst: "压缩包",
    "7z": "压缩包", "tar.gz": "压缩包", "tar.xz": "压缩包", "tar.bz2": "压缩包", "tar.zst": "压缩包"
  };
  const type = Object.hasOwn(formats, format) ? formats[format] : "文件类型不明";
  const details = [
    systems.length > 1 ? "系统线索冲突（" + systems.join("、") + "），请查看作者说明。"
      : system ? (markers.length ? "文件名含 " + system + " 标记。" : "这个扩展名通常用于 " + system + "。")
        : "无法从文件名判断适用系统。",
    arch ? "文件名的架构标记为 " + arch + "。"
      : cpu.length > 1 ? "文件名有多个架构标记（" + cpu.join("、") + "），请核对作者说明。"
        : "无法从文件名判断处理器架构。"
  ];
  if (type === "压缩包") details.push("单凭压缩包扩展名无法判断里面是程序还是源码。");
  if (type === "文件类型不明") details.push("请核对作者对这个附件用途的说明。");
  if (system && platform && platform !== system) details.push("当前浏览器报告的系统为 " + platform + "。");
  const checks = ["文件名和扩展名只能提供线索。下载前请核对作者的兼容说明。"];
  if (system === "Windows") checks.push("在 Windows「设置 → 系统 → 系统信息」查看系统类型。");
  if (system === "macOS") checks.push("在苹果菜单「关于本机」查看芯片，Apple 芯片对应 ARM64，Intel 对应 x64。");
  if (system === "Linux") checks.push("同时核对发行版、软件包格式和处理器类型。");
  const result = term(type, details.join(""), checks.join(""));
  result.isPackageOrArchive = Object.hasOwn(formats, format);
  if (system && system === platform && arch) {
    result.architectures = universal ? ["ARM64", "x64"] : cpu;
  }
  return result;
}
