<div align="center">

<img src="icons/icon128.png" width="88" height="88" alt="GitHub 中文引导图标">

# GitHub 中文引导

**看懂按钮，找到入口，少在 GitHub 上迷路。**

给 GitHub 初学者的中文操作向导：鼠标停一下，看看这个功能是什么、下一步怎么做。

![主分支版本 0.4.21](https://img.shields.io/badge/main-v0.4.21-2563EB?style=flat-square)
![Microsoft Edge](https://img.shields.io/badge/Edge-推荐使用-0C8E78?style=flat-square&logo=microsoftedge&logoColor=white)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-64748B?style=flat-square)
![无需 API Key](https://img.shields.io/badge/API_Key-无需配置-64748B?style=flat-square)

[**在 Edge 商店安装**][edge-store] · [功能演示](#功能演示) · [开始使用](#开始使用) · [详细指南](docs/usage.md) · [反馈问题][new-issue]

</div>

<br>

![先看原始英文界面，再悬停 Code、Issues、Pull requests 查看旁边出现的中文解释](docs/assets/hover-guide.gif)

<p align="center"><sub>真实操作录屏：保留 GitHub 原界面，在需要时显示中文说明。<a href="docs/assets/hover-guide.png">查看静态图</a></sub></p>

## 它能帮你做什么

- **看懂入口**：`Code`、`Issues`、`Pull requests`、`Releases` 等常用入口，悬停或用 Tab 聚焦即可查看中文用途说明。
- **找到下载位置**：从仓库页定位发布版本，在 Assets 中查看文件类型、系统和架构线索。
- **完成新手任务**：「找项目」「认识仓库」「下载软件」三个入口，帮助你迈出第一步。
- **用中文找功能**：在右下角面板输入「项目说明」或 `Star`，定位当前页面已识别的入口。
- **按自己的节奏浏览**：随时切到「仅手动查询」，需要时再打开面板，不用一直显示悬停提示。

**无需配置 API Key，无需调用在线翻译服务。**

仓库名、作者名、项目简介和 README 正文保留原文；这里提供的是功能与操作解释。

## 安装

### 推荐：Microsoft Edge 扩展商店

1. 打开 [GitHub 中文引导的官方商店页面][edge-store]。
2. 点击「获取」并确认「添加扩展」。
3. 刷新已经打开的 GitHub 页面，从右下角「中文引导」开始。

也可以在 Edge 扩展商店中搜索 **GitHub 中文引导**。安装后无需再配置翻译引擎。

### 本地加载：适合开发与试用主分支

1. 在本仓库点击 **Code → Download ZIP**，下载后解压；也可以运行下面的克隆命令。
2. 在 Edge 地址栏输入 `edge://extensions`，开启「开发人员模式」。
3. 点击「加载解压缩的扩展」，选择**直接包含 `manifest.json` 的文件夹**。
4. 确认扩展已启用，再刷新 GitHub 页面。

```bash
git clone https://github.com/30IO/github-cn-guide.git
```

> 商店版、[Release 版][releases]与 main 分支可能不一致，以你安装的版本为准。不要同时启用商店版和本地副本，以免出现两个引导入口。

当前推荐在 **Windows + Microsoft Edge** 使用。扩展采用 Manifest V3；其他 Chromium 浏览器可尝试本地加载，但尚未经过与 Edge 同等范围的验证。

## 功能演示

### 01 · 下载前，先看懂文件名

进入 Releases，展开 Assets，把鼠标移到附件名上，就能查看文件类型、系统与架构的线索。

![悬停发布附件，查看 Linux deb 软件包、系统与架构等中文提示](docs/assets/release-assets.gif)

[查看静态图](docs/assets/release-assets.png)

- 区分 `.exe`、`.msi`、`.dmg`、`.deb` 和常见压缩包的用途。
- 查看 Windows、Linux、macOS，以及 x64、ARM64 等文件名标记。
- 对部分源码、调试与校验附件给出解释；遇到信息缺失或冲突，也会提示进一步核对。
- 下载失败时，可在帮助中复制附件的 **GitHub 原下载链接**。

**提示来自文件名与扩展名，不是软件包检测结果。**

安装前仍需核对作者的兼容性和使用说明；`Source code` 源码归档不等于安装包。

### 02 · 认识 README，找到项目说明

README 通常是了解项目用途和安装方式的起点。扩展会解释这个区块的作用，保留正文，让你继续按作者的说明阅读。

![在 README 区块查看中文用途说明，项目正文保持原文](docs/assets/readme-hint.gif)

[查看静态图](docs/assets/readme-hint.png)

这项功能不会自动翻译或总结任意项目的 README 正文。

### 03 · 新手步骤与手动查询，随时打开

从右下角面板打开「新手引导」，选择当前要做的事；也可以切到「仅手动查询」，在需要时主动找功能。

<p align="center">
  <img src="docs/assets/beginner-panel.gif" width="480" alt="展开新手任务卡片，再打开中文引导面板查看查询框和手动模式入口">
</p>

<p align="center"><a href="docs/assets/beginner-panel.png">查看静态图</a></p>

<sub>以上 GIF 来自真实录屏，已裁去浏览器地址／搜索栏与系统任务栏。录屏版本与当前版本可能存在少量界面差异。</sub>

## 开始使用

**第一次访问 GitHub**：在首次出现的引导中选择「找项目」「认识仓库」或「下载软件」。点了「跳过」也没关系，之后可以从右下角再次打开「新手引导」。

**只想看懂某个按钮**：把鼠标停在已支持的入口上，或用 Tab 聚焦它，查看旁边的中文说明。

**不知道功能在哪里**：打开「中文引导」，输入「项目说明」、`Star` 或想找的功能，再选择结果，页面会定位到对应位置。

**想直接下载软件**：点击「带我找下载」，先看 Releases；没有可用发布版本时，按引导查看 README 中的安装说明。

**想安静浏览**：点击「仅手动查询」。同一标签页刷新后仍记住选择，点击「恢复自动提示」可重新开启。

更多操作见 [完整使用指南](docs/usage.md)，包括页面覆盖范围、Code 菜单、源码下载和下载失败时的处理方式。

## 常见问题

<details>
<summary><strong>为什么安装后没有提示？</strong></summary>

确认扩展已启用并允许在 GitHub 运行，刷新安装前已打开的页面，再试试 `Code` 等已支持的入口。若处于「仅手动查询」模式，可恢复自动提示。

当前匹配范围为 `https://github.com/*`，不包括 GitHub Enterprise 自建域名、GitHub Pages 或其他网站。GitHub 改版、账号权限与实验界面也可能影响匹配。

</details>

<details>
<summary><strong>它会把整页英文翻成中文吗？</strong></summary>

不会。它解释已识别的页面入口与操作，保留原始内容，不是整页翻译器。未支持的入口也不会被强行替换。

</details>

<details>
<summary><strong>它会替我选择或自动下载软件吗？</strong></summary>

不会。它帮助定位入口、解释文件名线索，最后由你核对作者说明并点击下载。扩展不会检查软件包内部内容，也不保证文件兼容或安全。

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

欢迎 [提交问题或建议][new-issue]。为便于复现，建议说明：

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

[edge-store]: https://microsoftedge.microsoft.com/addons/detail/github-%E4%B8%AD%E6%96%87%E5%BC%95%E5%AF%BC/hcnheonamhgpgobolfophgdijaepajhj
[releases]: https://github.com/30IO/github-cn-guide/releases
[new-issue]: https://github.com/30IO/github-cn-guide/issues/new
