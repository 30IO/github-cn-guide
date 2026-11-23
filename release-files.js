// Classify only the published filename. Package contents and hardware are unknown.
function githubGuideReleaseFile(filename, platform) {
  const name = filename.toLowerCase();
  const tokens = new Set(name.split(/[^a-z0-9]+/));
  const has = (...words) => words.some(word => tokens.has(word));
  const term = (chinese, summary, detail = "") => ({
    english: filename, chinese, summary, detail, labels: []
  });
  if (/\.(sha\d+|md5|sig|asc|minisig|blockmap)$/.test(name) || /^(sha\d+sums|checksums?)(\.|$)/.test(name)) {
    return term("校验或签名文件", "用于验证下载文件。要安装软件，请找同版本的程序包。");
  }
  if (has("source", "sources", "src") && /\.(zip|gz|xz|bz2|tar|zst)$/.test(name)) {
    return term("可能是源码包", "文件名带有源码标记。如果想直接使用软件，请查找作者提供的程序包。");
  }
  if (has("symbols", "debuginfo", "debugsymbols") || /\.pdb$/.test(name)) {
    return term("调试文件", "供开发者排查问题时使用。日常安装请找同版本的程序包。");
  }
  const windows = /\.(exe|msi|msix|msixbundle)$/.test(name) || has("windows", "win", "win32", "win64");
  const mac = /\.(dmg|pkg)$/.test(name) || has("mac", "macos", "osx", "darwin");
  const linux = /\.(deb|rpm|appimage)$/.test(name) || has("linux");
  const systems = [windows && "Windows", mac && "macOS", linux && "Linux"].filter(Boolean);
  const system = systems.length === 1 ? systems[0] : "";
  const cpu = [];
  if (has("arm64", "aarch64")) cpu.push("ARM64");
  if (has("x64", "amd64", "win64") || /(?:^|[^a-z0-9])x86[_-]64(?:$|[^a-z0-9])/.test(name)) cpu.push("x64");
  if (!cpu.includes("x64") && has("x86", "i386", "i686", "ia32")) cpu.push("x86（32 位）");
  if (has("armv7", "armhf")) cpu.push("32 位 ARM");
  const arch = mac && has("universal", "universal2") ? "Intel 和 Apple 芯片" : cpu.join("、");
  const details = [];
  if (system && platform) details.push(platform === system ? "系统名称与你当前的电脑一致。" : "你当前的设备系统是 " + platform + "。");
  if (arch) details.push("文件名标注的处理器类型为 " + arch + "。");
  if (system === "Windows") details.push("在 Windows「设置 → 系统 → 系统信息」查看系统类型，再选择对应版本。");
  if (system === "macOS") details.push("在苹果菜单「关于本机」查看芯片，Apple 芯片对应 ARM64，Intel 对应 x64。");
  if (system === "Linux") details.push("同时核对发行版、软件包格式和处理器类型。");
  if (!system || !arch) details.push("未标明的兼容条件请查看作者的安装说明。");
  const formats = { exe:"可执行文件", msi:"安装包", msix:"安装包", msixbundle:"安装包", dmg:"磁盘映像", pkg:"安装包", appimage:"应用程序", deb:"Debian 系软件包", rpm:"RPM 软件包", zip:"压缩包", gz:"压缩包", xz:"压缩包", "7z":"压缩包" };
  const format = formats[name.split(".").at(-1)] || "发布附件";
  const result = term([system, arch, format].filter(Boolean).join(" · "), details.join(""));
  if (system && system === platform && arch) {
    result.architectures = mac && has("universal", "universal2") ? ["ARM64", "x64"] : cpu;
  }
  return result;
}
