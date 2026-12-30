# 版本更新记录

[返回项目首页](README.md) · [查看 GitHub Releases](https://github.com/30IO/github-cn-guide/releases)

## 已发布版本

以下日期取自 GitHub Releases。`main` 分支的版本号见 [manifest.json](manifest.json)，Edge 商店的更新进度可能不同。

### v0.4.22 · [2026-12-30 发布](https://github.com/30IO/github-cn-guide/releases/tag/v0.4.22)

- 点「带我找项目」后，可以直接在「中文引导」面板内输入项目名或用途。修复了打字时输入框偶尔失去焦点的问题。
- 面板新增「反馈与建议」，点击后在新标签页打开本项目的新建 Issue 页面。
- 新建 Issue 时，可以查看标题、描述、添加附件和提交按钮的中文说明，也可以在面板中搜索「标题」或「添加附件」。
- 仓库和扩展压缩包中加入了 [MITNC-1.0 许可证](LICENSE)，仅适用于本仓库中由 30IO 享有著作权的原创内容。

### v0.4.21 · [2026-12-03 发布](https://github.com/30IO/github-cn-guide/releases/tag/v0.4.21)

- 仓库设置侧栏和 `Settings → General` 页新增中文提示，涵盖仓库名称、合并方式和可见性等选项。
- 在仓库设置页打开「中文引导」，可以搜索「合并」「可见性」等关键词，定位本页已识别的选项。
- 新增 [使用指南](docs/usage.md)，并用动图演示悬停提示、辨认下载附件、查找 README 和使用新手引导。

### v0.4.16 · [2026-12-01 发布](https://github.com/30IO/github-cn-guide/releases/tag/v0.4.16)

- 与 v0.4.13 相比，新建仓库页增加了中文提示和本页查询，涵盖仓库归属、名称、可见性、README、`.gitignore` 和许可证等选项。
- 增加扩展图标和工具栏图标，扩展名称与简介改用简体中文语言文件。

根据发布说明，此版本从 Edge 商店安装版恢复，发布时尚未重新进行完整测试。

## 早期代码快照

以下标签未找到对应的 GitHub Release。日期为代码提交日期（北京时间），变更按相邻快照整理。缺少独立记录的中间版本不单独列出。

### v0.4.13 · [2026-11-24 提交](https://github.com/30IO/github-cn-guide/commit/db7cf61e5b82c6e4eef5fe84aa72dac04330acc3)

- 组织主页和组织的 `Repositories` 页支持中文提示与本页查询，可查看置顶项目、仓库搜索、筛选和排序等入口的用途。
- 补充顶部「＋」新建菜单按钮和 Copilot 聊天入口的中文说明。

### v0.4.7 标签 · [2026-11-24 提交](https://github.com/30IO/github-cn-guide/commit/8f193a26941f5947d8b93fae9dfc4f37d1a41808)

该标签下的 [manifest.json](https://github.com/30IO/github-cn-guide/blob/v0.4.7/manifest.json) 将版本号标为 `0.4.8`。这里只记录这份快照，不另列 v0.4.8。

- 首次使用时可选择「找项目」「认识仓库」「下载软件」三项任务，跳过后可从面板重新打开。
- 新增「仅手动查询」和「恢复自动提示」，刷新同一标签页后保留选择。
- 发布页没有版本时，可以按提示返回仓库查看 README。附件名缺少系统或架构标记、线索冲突时，会提示进一步核对。
- 软件包和压缩包的提示中新增「下载慢或失败？」，可以复制 GitHub 原下载链接。

### v0.4.6 · [2026-11-23 提交](https://github.com/30IO/github-cn-guide/commit/97b0b00b41388509ac31c6f3c94234b6e589f60e)

这是仓库中最早可核对的版本快照，当时已支持以下功能。

- 在 GitHub 首页按项目名或用途查找仓库，查看搜索结果中的分类、筛选和排序说明。
- 悬停或用键盘聚焦查看仓库、作者主页、账号菜单和个人设置等常用入口的中文解释，在面板中查找本页功能。
- 定位 README、`Code → Download ZIP` 和 `Releases`，查看发布附件的文件类型、系统和架构线索。
