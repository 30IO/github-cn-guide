<div align="center">

<img src="icons/icon128.png" width="88" height="88" alt="GitHub 中文引导图标">

# GitHub 中文引导

**在 GitHub 上找项目、看懂操作、辨认下载文件。**

这款面向新手的浏览器扩展保留了 GitHub 原界面。把鼠标停在按钮上看中文解释，或跟着任务引导一步步操作。

![主分支版本 0.4.22](https://img.shields.io/badge/main-v0.4.22-2563EB?style=flat-square)
![Microsoft Edge](https://img.shields.io/badge/Edge-推荐使用-0C8E78?style=flat-square&logo=microsoftedge&logoColor=white)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-64748B?style=flat-square)
![无需 API Key](https://img.shields.io/badge/API_Key-无需配置-64748B?style=flat-square)

[**在 Edge 商店安装**][edge-store] · [本地加载](#本地加载) · [开始使用](#开始使用) · [功能演示](#功能演示) · [详细指南](docs/usage.md) · [版本更新记录](CHANGELOG.md) · [反馈问题][new-issue]

</div>

在 `Releases`（发布版本）里展开 `Assets`（附件）。把鼠标停在文件名上，看看后缀代表哪类文件，哪些标记说明了系统和处理器架构。

![悬停 OBS Studio 的发布附件，查看 .deb 软件包、Linux 和 x64 架构提示](docs/assets/release-assets.gif)

<p align="center"><sub>图中的 <code>.deb</code> 通常用于 Debian 系 Linux，<code>x86_64</code> 表示 x64 架构。<a href="docs/assets/release-assets.png">查看静态图</a></sub></p>

**文件名和扩展名只能提供线索。** 扩展不会检查包内内容、替你选择文件或自动下载。请按作者的安装说明核对兼容性。

## 安装

### Microsoft Edge 扩展商店（推荐）

1. 打开 [GitHub 中文引导的官方商店页面][edge-store]。
2. 点击「获取」并确认「添加扩展」。
3. 刷新已经打开的 GitHub 页面，从右下角「中文引导」开始。

也可以在 Edge 扩展商店中搜索 **GitHub 中文引导**。安装后无需配置 API Key，扩展也不调用在线翻译服务。

### 本地加载

1. 打开 [Releases][releases]，在 `Assets` 中下载以 `github-chinese-guide-v` 开头的 ZIP 文件并解压。
2. 在 Edge 地址栏输入 `edge://extensions`，开启「开发人员模式」。
3. 点击「加载解压缩的扩展」，选择 **直接包含 `manifest.json` 的文件夹**。
4. 确认扩展已启用，再刷新 GitHub 页面。

想试用主分支，可以在本仓库的 `main` 分支点击 **Code → Download ZIP** 后解压，或用以下命令克隆仓库，再从第 2 步开始。

```bash
git clone https://github.com/30IO/github-cn-guide.git
```

> 顶部徽章显示 `main` 分支的版本。GitHub 已发布版本和 Edge 商店版可能与主分支不同，请以实际安装的版本为准。不要同时启用商店版和本地副本，以免出现两个引导入口。

当前推荐在 **Windows + Microsoft Edge** 使用。扩展采用 Manifest V3。其他 Chromium 浏览器可尝试本地加载，但尚未经过与 Edge 同等范围的验证。

## 开始使用

首次访问 GitHub 首页、搜索页或仓库页时，右下角会出现三个任务。点了「跳过」也没关系，随时可以在这些页面打开「中文引导 → 新手引导」。

1. 选 **「找项目」**，或在首页、搜索页点「中文引导 → 带我找项目」。在面板里输入项目名或用途，比如用 `screenshot` 找截图工具。点「搜仓库」，再从 GitHub 搜索结果中点项目名进入仓库。
2. 选 **「认识仓库」**，找到 README（项目说明）。想找安装步骤，可以先看 `Installation` 或 `Getting started`。
3. 选 **「下载软件」**，或在仓库页点「中文引导 → 带我找下载」。按提示进入 `Releases`，展开 `Assets`。如果没有发布版本，回到 README 查看安装说明或项目官网。

**想找当前页面上的功能？** 仓库页的面板只搜索本页已识别的入口。试着输入「项目说明」或 `Star`，选中结果后，页面会滚动到相应位置并显示解释。

### 怎样辨认下载文件

| 附件名或标记 | 可以读出什么 |
| --- | --- |
| `.exe`、`.msi` | 常见的 Windows 可执行文件和安装包。 |
| `.dmg`、`.deb` | 前者通常是 macOS 磁盘映像，后者通常是 Debian 系 Linux 软件包。 |
| `x64`、`amd64`、`x86_64` | 都表示 x64 处理器架构。 |
| `arm64`、`aarch64` | 都表示 ARM64 处理器架构。 |
| `Source code`、`.zip` | GitHub 的 `Source code` 是源码归档，不能当作安装包。其他 `.zip` 可能包含程序，也可能是源码。 |
| `.sha256`、`.sig`、`.pdb` | 前两种常用于校验或签名，后一种通常供开发者调试。 |

浏览器提供相关信息时，扩展会在本机对比系统和架构。遇到标记缺失或线索冲突，扩展会提示你进一步核对。

- **下载慢或失败时**，在软件包或压缩包的提示里展开「下载慢或失败？」，点「复制原下载链接」，用 GitHub 原地址重试。
- **想下载源码时**，在仓库页的面板中搜索「下载源码」，选择「Code → Download ZIP」。引导会定位到下载项，由你点击下载当前分支的源码。

### 新建仓库、修改设置和提交问题

以下页面也支持悬停查看中文说明，或在面板中搜索本页功能。

- **新建仓库**（`New repository`）时，查看仓库归属、名称、简介和可见性的含义，了解添加 README、`.gitignore` 忽略规则和许可证各有什么用。
- 打开 **仓库设置**（`Settings`），查看侧栏入口的说明。在 `General`（通用设置）页，还可以了解仓库名称、合并方式和可见性等选项。能看到哪些设置取决于你的权限。
- **新建 Issue**（议题）时，在标题（`Add a title`）里用一句话概括问题，在描述（`Add a description`）里写清操作步骤和实际结果。可以在附件区粘贴截图、拖入或选择文件。检查后点 `Create`，将议题提交到当前仓库。

更多操作见 [完整使用指南](docs/usage.md)，包括搜索筛选、个人与组织主页、账号设置和 Code 菜单等。

## 功能演示

### 01 · 悬停查看按钮用途

把鼠标移到 `Code`、`Issues`、`Pull requests` 等已支持的入口上，或用 Tab 键聚焦它们，就能在旁边看到中文解释。

![先看原始英文界面，再悬停 Code、Issues、Pull requests 查看旁边出现的中文解释](docs/assets/hover-guide.gif)

[查看静态图](docs/assets/hover-guide.png)

### 02 · 认识 README，找到项目说明

把鼠标停在 README 标签上，展开「操作细节」，看看哪些关键词能帮你找到安装方法。

![在 README 区块查看中文用途说明，项目正文保持原文](docs/assets/readme-hint.gif)

[查看静态图](docs/assets/readme-hint.png)

### 03 · 新手步骤与手动查询，随时打开

在右下角面板打开「新手引导」，或点「仅手动查询」暂停悬停和键盘聚焦提示。刷新同一标签页仍会记住选择。需要时点「恢复自动提示」即可。

<p align="center">
  <img src="docs/assets/beginner-panel.gif" width="480" alt="展开新手任务卡片，再打开中文引导面板查看查询框和手动模式入口">
</p>

<p align="center"><a href="docs/assets/beginner-panel.png">查看静态图</a></p>

<sub>以上 GIF 来自真实录屏，已裁去浏览器地址／搜索栏与系统任务栏。录屏版本与当前版本可能存在少量界面差异。</sub>

## 常见问题

<details>
<summary><strong>为什么安装后没有提示？</strong></summary>

确认扩展已启用并允许在 GitHub 运行，刷新安装前已打开的页面，再试试 `Code` 等已支持的入口。若处于「仅手动查询」模式，可恢复自动提示。

当前匹配范围为 `https://github.com/*`，不包括 GitHub Enterprise 自建域名、GitHub Pages 或其他网站。GitHub 改版、账号权限与实验界面也可能影响匹配。

</details>

<details>
<summary><strong>它会把整页英文翻成中文吗？</strong></summary>

不会。扩展只解释已识别的入口和操作。仓库名、作者名、项目简介和 README 正文保留原文，也不会自动总结 README。

</details>

<details>
<summary><strong>它会替我选择或自动下载软件吗？</strong></summary>

不会。即使系统和架构标记与电脑一致，也不能保证文件兼容或安全。请核对作者说明后自行选择并点击下载。

</details>

<details>
<summary><strong>更新了本地文件，为什么还是旧界面？</strong></summary>

在 `edge://extensions` 对这个扩展点击「重新加载」，再刷新 GitHub 页面。如果出现重复入口，请关闭商店版或本地副本中的一个。

</details>

## 数据与权限

- 当前版本的中文词条与解释随扩展打包，在 GitHub 页面本地匹配；没有接入在线翻译、AI 接口或统计上报服务。
- 通过浏览器的本地／会话存储记住首次引导、当前标签页的提示模式与任务进度。
- 用户点击「复制原下载链接」时，才尝试写入剪贴板；搜索和下载仍通过 GitHub 原有页面进行。
- 当前清单仅向 `https://github.com/*` 注入内容脚本，没有声明额外的 `permissions` 权限项。

实现可查看 [manifest.json](manifest.json) 和 [guide.js](guide.js)。这里说明的是扩展自身行为，不替代 GitHub 或浏览器的数据处理规则。

## 反馈与参与

打开右下角「中文引导」，点「反馈与建议」，会在新标签页打开 [本扩展的新建 Issue 页面][new-issue]。请登录 GitHub 后提交。为便于复现，建议附上以下信息。

- 出问题的页面地址，以及具体按钮或完整附件名。
- 你看到的提示、期望的解释，以及相关截图。
- 浏览器版本、扩展版本、系统类型，是否开启手动查询。

截图前请遮挡令牌、私人邮箱和私有仓库内容。提交改进时，尽量围绕一个具体入口或问题展开，并补充复现步骤。

## 开发与维护

这是一个原生 JavaScript 浏览器扩展，**无需安装 npm 依赖或执行构建**，可直接按上面的本地加载方式调试。

- `manifest.json`：版本、页面匹配与内容脚本声明。
- `guide.js`：提示面板、页面识别、任务与交互逻辑。
- `terms.js` / `settings-terms.js`：常用页面与设置页的中文词条。
- `release-files.js`：发布附件的文件名分类与系统／架构线索。
- `labels.css`：注入标签的样式。
- `docs/`：使用指南、GIF 和静态预览。

安装 Node.js 后，可在仓库根目录运行语法检查：

```bash
node --check guide.js
node --check terms.js
node --check settings-terms.js
node --check release-files.js
```

语法检查不能代替浏览器验证。修改后请重新加载扩展，实际检查悬停、Tab 聚焦、手动模式、首次引导与下载帮助。

需要更新动图时，使用原始录屏运行：

```bash
python -m pip install imageio-ffmpeg
python scripts/generate_demo_gifs.py --input "recording.mkv"
```

裁切区间与尺寸在 [生成脚本](scripts/generate_demo_gifs.py) 中集中维护。原始录屏不随仓库发布。

## 许可证

[MITNC-1.0（MIT + NO CLAUDE）](LICENSE) 仅适用于本仓库中由 30IO 享有著作权的原创内容。第三方代码、依赖、图像和商标等仍适用各自条款。此前按其他条款授予的许可不受影响。

[edge-store]: https://microsoftedge.microsoft.com/addons/detail/github-%E4%B8%AD%E6%96%87%E5%BC%95%E5%AF%BC/hcnheonamhgpgobolfophgdijaepajhj
[releases]: https://github.com/30IO/github-cn-guide/releases
[new-issue]: https://github.com/30IO/github-cn-guide/issues/new
