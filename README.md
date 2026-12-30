# 🍎 OpenApps · macOS 开源应用收集

> 收录真正开源、装在 macOS 上就能用的应用。所有数据维护在 [`data/apps.json`](data/apps.json)，本 README 与网页均由脚本生成。

[![收录应用](https://img.shields.io/badge/收录-319%20个应用-2ea44f?style=flat-square)](data/apps.json)
[![分类](https://img.shields.io/badge/分类-12-0969da?style=flat-square)](data/categories.json)
[![Star 总数](https://img.shields.io/badge/Star%20总数-4.6M-d29922?style=flat-square)](#-统计)
[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

**在线浏览**：<https://macappbox.github.io/openapps/>　|　**提交应用**：[Issue 投稿](https://github.com/macappbox/openapps/issues/new?template=submit-app.yml) / [Pull Request](CONTRIBUTING.md)　|　**维护者**：[www.macappbox.com](https://www.macappbox.com)

## 收录标准

- 源码公开在 GitHub，且带有可识别的开源许可证
- 提供 macOS 可用的形态（原生应用、跨平台桌面应用或带 GUI 的工具）
- 不收录纯命令行工具、闭源或「源码可见但无开源许可」的项目
- 已归档的项目会标注 ⚠️ 并逐步移出；超过一年没有提交的项目标注 ⏳

> 图例：✨ 编辑精选　⚠️ 已归档　⏳ 超过一年未提交　⭐ Star 数为 GitHub 实时数据，每日同步

## ✨ 编辑精选

从全部应用里挑出的 18 个「新 Mac 先装这些」：上手快、维护活跃，并且覆盖效率、开发、影音、AI、系统等主要场景。

| 应用 | 分类 | 简介 | 安装 |
| --- | --- | --- | --- |
| ✨ [Rectangle](https://github.com/rxhanson/Rectangle) | ⚡ 效率工具 · 窗口管理 | 用快捷键和屏幕边缘吸附来移动、缩放窗口，Spectacle 的现代替代品 | `brew install --cask rectangle` |
| ✨ [Ice](https://github.com/jordanbaird/Ice) | ⚡ 效率工具 · 菜单栏与刘海 | 强大的菜单栏管理器，可隐藏、折叠分组菜单栏图标 | `brew install --cask jordanbaird-ice` |
| ✨ [iTerm2](https://github.com/gnachman/iTerm2) | 🛠️ 开发者工具 · 终端模拟器 | macOS 上功能最全面的终端模拟器，支持分屏、搜索、SSH 集成 | `brew install --cask iterm2` |
| ✨ [Ghostty](https://github.com/ghostty-org/ghostty) | 🛠️ 开发者工具 · 终端模拟器 | 由 Zig 编写的快速、原生、跨平台终端模拟器，原生支持 macOS | `brew install --cask ghostty` |
| ✨ [IINA](https://github.com/iina/iina) | 🎬 影音播放与处理 · 视频播放器 | 为 macOS 打造的现代视频播放器，基于 mpv，界面原生 | `brew install --cask iina` |
| ✨ [OBS Studio](https://github.com/obsproject/obs-studio) | 🎬 影音播放与处理 · 录屏与演示 | 录屏与直播推流的事实标准，支持多场景与丰富插件 | `brew install --cask obs` |
| ✨ [Mole](https://github.com/tw93/Mole) | 🖥️ 系统与硬件 · 磁盘清理与卸载 | 开源的 Mac 清理与优化工具，提供命令行与原生应用两种形态 | `brew install mole` |
| ✨ [Stats](https://github.com/exelban/stats) | 🖥️ 系统与硬件 · 系统监控 | 菜单栏里的 macOS 系统监控：CPU、内存、磁盘、网络、温度、风扇 | `brew install --cask stats` |
| ✨ [LocalSend](https://github.com/localsend/localsend) | 🧰 实用小工具 · 文件互传 | 局域网内跨设备互传文件与文本，不走云端、不联网 | `brew install --cask localsend` |
| ✨ [Zen Browser](https://github.com/zen-browser/desktop) | 🌐 浏览器 · 通用浏览器 | 基于 Firefox 的高可定制浏览器，主打侧边栏与分屏工作流 | `brew install --cask zen` |
| ✨ [Ollama](https://github.com/ollama/ollama) | 🤖 AI 客户端 · 本地模型运行 | 一条命令在本地运行 Llama、Qwen、Gemma 等开源大模型 | `brew install ollama` |
| ✨ [Cherry Studio](https://github.com/CherryHQ/cherry-studio) | 🤖 AI 客户端 · AI 助手与知识库 | 支持多家大模型服务的桌面 AI 客户端，可自建知识库与智能体 | `brew install --cask cherry-studio` |
| ✨ [Logseq](https://github.com/logseq/logseq) | 📚 笔记与阅读 · 笔记与知识库 | 面向知识管理的双链大纲笔记工具，支持本地 Markdown 文件 | `brew install --cask logseq` |
| ✨ [MarkText](https://github.com/marktext/marktext) | 📚 笔记与阅读 · Markdown 编辑器 | 简洁优雅的实时预览 Markdown 编辑器 | `brew install --cask mark-text` |
| ✨ [draw.io Desktop](https://github.com/jgraph/drawio-desktop) | 🎨 设计与图像 · 图表与流程图 | 流程图、架构图与白板工具的桌面版，文件可离线保存 | `brew install --cask drawio` |
| ✨ [Cryptomator](https://github.com/cryptomator/cryptomator) | 🔒 安全与网络 · 文件加密 | 给云盘里的文件做透明加密 | `brew install --cask cryptomator` |
| ✨ [Telegram Desktop](https://github.com/telegramdesktop/tdesktop) | 💬 通讯与邮件 · 即时通讯 | Telegram 官方桌面客户端 | `brew install --cask telegram` |
| ✨ [PlayCover](https://github.com/PlayCover/PlayCover) | 🎮 游戏 · 模拟器与兼容层 | 在 Apple Silicon Mac 上运行 iOS 应用与游戏，支持键鼠和手柄 | — |

## 目录

- [⚡ 效率工具](#productivity) · 45
  - [窗口管理](#productivity-window) · 8
  - [菜单栏与刘海](#productivity-menubar) · 8
  - [剪贴板管理](#productivity-clipboard) · 5
  - [启动器与命令面板](#productivity-launcher) · 6
  - [快捷操作与自动化](#productivity-automation) · 5
  - [专注与计时](#productivity-focus) · 5
  - [时间追踪与待办](#productivity-timetrack) · 3
  - [日历与日程](#productivity-calendar) · 3
  - [学习与课堂](#productivity-study) · 1
  - [应用与包管理](#productivity-app-manager) · 1
- [🖥️ 系统与硬件](#system) · 32
  - [系统监控](#system-monitor) · 5
  - [显示器控制](#system-display) · 3
  - [鼠标与触控板](#system-pointing) · 4
  - [键盘与外设](#system-keyboard) · 3
  - [音频与音量](#system-audio) · 3
  - [磁盘清理与卸载](#system-cleanup) · 7
  - [磁盘与存储](#system-storage) · 3
  - [硬件与接口](#system-hardware) · 1
  - [界面与屏保](#system-appearance) · 2
  - [系统升级与兼容](#system-upgrade) · 1
- [🛠️ 开发者工具](#developer) · 59
  - [代码编辑器](#developer-editor) · 7
  - [终端模拟器](#developer-terminal) · 9
  - [AI 编程工具](#developer-ai-coding) · 4
  - [数据库客户端](#developer-database) · 8
  - [Git 与版本控制](#developer-git) · 7
  - [虚拟机与容器](#developer-virt) · 4
  - [网络与接口调试](#developer-api) · 3
  - [移动与 Apple 开发](#developer-mobile) · 4
  - [逆向与二进制](#developer-reverse) · 2
  - [调试与排错](#developer-debugging) · 3
  - [嵌入式与工具链](#developer-embedded) · 1
  - [开发辅助](#developer-workflow) · 5
  - [打包与分发](#developer-packaging) · 2
- [🎬 影音播放与处理](#media) · 30
  - [视频播放器](#media-video) · 5
  - [音乐播放器](#media-music) · 8
  - [歌词与音乐控制](#media-lyrics) · 3
  - [录屏与演示](#media-recording) · 4
  - [压缩与转码](#media-transcode) · 4
  - [剪辑与音频编辑](#media-editing) · 3
  - [字幕处理](#media-subtitle) · 1
  - [播客客户端](#media-podcast) · 1
  - [流媒体下载](#media-streaming) · 1
- [📚 笔记与阅读](#notes) · 27
  - [Markdown 编辑器](#notes-markdown) · 5
  - [笔记与知识库](#notes-notes) · 9
  - [学术与写作](#notes-academic) · 3
  - [电子书](#notes-ebook) · 4
  - [RSS 订阅阅读](#notes-rss) · 5
  - [手写与批注](#notes-handwriting) · 1
- [💬 通讯与邮件](#communication) · 13
  - [邮件客户端](#communication-email) · 4
  - [即时通讯](#communication-im) · 6
  - [团队协作](#communication-team) · 1
  - [网络电话](#communication-voip) · 1
  - [聚合聊天](#communication-aggregator) · 1
- [🤖 AI 客户端](#ai) · 13
  - [AI 助手与知识库](#ai-chat) · 4
  - [本地模型运行](#ai-local-model) · 1
  - [AI 编程辅助](#ai-ai-assist) · 2
  - [AI 用量与额度](#ai-quota) · 4
  - [会议与语音转录](#ai-transcription) · 2
- [🌐 浏览器](#browser) · 7
  - [通用浏览器](#browser-general) · 5
  - [AI 浏览器](#browser-ai-browser) · 1
  - [链接路由](#browser-router) · 1
- [🔒 安全与网络](#security) · 16
  - [远程桌面与串流](#security-remote) · 3
  - [防火墙与流量分析](#security-firewall) · 3
  - [VPN 与隐私](#security-vpn) · 2
  - [协议文件传输](#security-file-transfer) · 1
  - [系统安全与排查](#security-malware) · 3
  - [文件加密](#security-encryption) · 2
  - [密码与认证](#security-auth) · 2
- [🧰 实用小工具](#utilities) · 51
  - [文件互传](#utilities-transfer) · 5
  - [同步与备份](#utilities-sync) · 3
  - [文件与压缩管理](#utilities-file-manager) · 5
  - [安卓投屏与控制](#utilities-android) · 1
  - [翻译与 OCR](#utilities-translate) · 3
  - [听写与语音转写](#utilities-voice) · 5
  - [截图与录屏](#utilities-screenshot) · 3
  - [下载工具](#utilities-download) · 3
  - [快速预览扩展](#utilities-quicklook) · 4
  - [输入法增强](#utilities-input-method) · 2
  - [按键与外设控制](#utilities-keys) · 4
  - [启动盘制作](#utilities-boot) · 2
  - [桌面美化](#utilities-desktop) · 2
  - [趣味小工具](#utilities-fun) · 1
  - [系统小工具](#utilities-sys-tools) · 4
  - [计算与生活](#utilities-life) · 4
- [🎨 设计与图像](#design) · 19
  - [三维建模与雕刻](#design-modeling) · 3
  - [绘画与动画](#design-painting) · 2
  - [截图与标注](#design-capture) · 3
  - [图片压缩](#design-compress) · 2
  - [图床上传](#design-image-host) · 2
  - [照片管理](#design-photo) · 2
  - [图像处理与浏览](#design-image-tools) · 2
  - [图表与流程图](#design-diagram) · 1
  - [动态壁纸](#design-wallpaper) · 1
  - [元数据清理](#design-metadata) · 1
- [🎮 游戏](#games) · 7
  - [模拟器与兼容层](#games-emulator) · 3
  - [策略与模拟经营](#games-strategy) · 3
  - [棋牌对弈](#games-board) · 1

<a id="productivity"></a>

## ⚡ 效率工具

> 窗口管理、剪贴板、启动器、菜单栏等提升日常效率的工具

<a id="productivity-window"></a>

### 窗口管理

> 窗口布局、吸附、切换与置顶小窗

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| ✨ [Rectangle](https://github.com/rxhanson/Rectangle) | 用快捷键和屏幕边缘吸附来移动、缩放窗口，Spectacle 的现代替代品 [官网](https://rectangleapp.com) | `brew install --cask rectangle` | Swift | MIT | 31k | 2026-12-29 |
| [yabai](https://github.com/asmvik/yabai) | 基于二叉空间分割的平铺窗口管理器，用快捷键自动排列与切换窗口 | — | C | MIT | 30k | 2026-12-03 |
| [AeroSpace](https://github.com/nikitabobko/AeroSpace) | 面向开发者的平铺式窗口管理器，配置即代码，键盘优先 | — | Swift | MIT | 24k | 2026-12-28 |
| [AltTab](https://github.com/lwouis/alt-tab-macos) | 把 Windows 上的 Alt+Tab 窗口切换体验带到 macOS，带缩略图预览 | `brew install --cask alt-tab` | Swift | GPL-3.0 | 17k | 2026-12-15 |
| [Amethyst](https://github.com/ianyh/Amethyst) | 自动平铺窗口管理器，按布局规则排列窗口，并提供图形化偏好设置 | `brew install --cask amethyst` | Swift | MIT | 16k | 2026-12-25 |
| [Loop](https://github.com/mrkai77/Loop) | 手势驱动的窗口管理工具，拖拽即可吸附布局 | `brew install --cask loop` | Swift | GPL-3.0 | 12k | 2026-12-27 |
| [JankyBorders](https://github.com/FelixKratz/JankyBorders) | 轻量的窗口边框高亮工具，清晰显示当前焦点窗口 | — | C | GPL-3.0 | 3.9k | 2026-05-14 |
| [Pennywise](https://github.com/nilbuild/pennywise) ⏳ | 把任意网页或视频固定在置顶小窗里，始终悬浮在其他窗口之上 | — | JavaScript | MIT | 3.9k | 2025-12-22 |

<a id="productivity-menubar"></a>

### 菜单栏与刘海

> 菜单栏图标管理、状态栏定制与刘海/灵动岛增强

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| ✨ [Ice](https://github.com/jordanbaird/Ice) | 强大的菜单栏管理器，可隐藏、折叠分组菜单栏图标 | `brew install --cask jordanbaird-ice` | Swift | GPL-3.0 | 30k | 2026-10-06 |
| [SketchyBar](https://github.com/FelixKratz/SketchyBar) | 高度可定制的 macOS 状态栏替代品，用脚本绘制内容 [官网](https://felixkratz.github.io/SketchyBar/) | — | C | GPL-3.0 | 13k | 2026-12-15 |
| [OnlySwitch](https://github.com/jacklandrin/OnlySwitch) | 全能菜单栏开关合集：隐藏刘海、深色模式、AirPods 等一键切换 | `brew install --cask only-switch` | Swift | MIT | 6.1k | 2026-12-28 |
| [Atoll](https://github.com/Ebullioscopic/Atoll) | 把 MacBook 刘海变成灵动岛，显示媒体控制与实时活动 | `brew install --cask atoll` | Swift | GPL-3.0 | 5.6k | 2026-12-30 |
| [SwiftBar](https://github.com/swiftbar/SwiftBar) | 用任意脚本（Shell、Python、JS 等）自定义 macOS 菜单栏内容 | `brew install --cask swiftbar` | Swift | MIT | 4.9k | 2026-12-29 |
| [Peninsula](https://github.com/celve/Peninsula) ⏳ | 把刘海变成动态信息区，聚焦窗口切换、通知与文件拖放 | `brew install --cask peninsula` | Swift | GPL-3.0 | 457 | 2025-10-10 |
| [CodexIsland](https://github.com/ericjypark/codex-island) | 把刘海变成 Claude Code / Codex 的实时活动岛 | — | Swift | MIT | 376 | 2026-12-14 |
| [CapyBar](https://github.com/stepn1k/CapyBar) | 菜单栏图标管理工具，可隐藏刘海后的图标 | — | Swift | MIT | 274 | 2026-12-29 |

<a id="productivity-clipboard"></a>

### 剪贴板管理

> 剪贴板历史记录、搜索与快速粘贴

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Maccy](https://github.com/p0deje/Maccy) | 轻量的剪贴板历史管理器，原生 Swift 实现，支持搜索 | `brew install --cask maccy` | Swift | MIT | 23k | 2026-12-06 |
| [CopyQ](https://github.com/hluk/CopyQ) | 带搜索、编辑和脚本功能的高级剪贴板管理器，保存历史记录随时粘贴 | `brew install --cask copyq` | C++ | GPL-3.0 | 13k | 2026-12-29 |
| [Flycut](https://github.com/TermiT/Flycut) | 面向开发者的剪贴板历史工具，搜索并粘贴历史内容 | `brew install --cask flycut` | Objective-C | MIT | 2.7k | 2026-08-07 |
| [Clipbara](https://github.com/mobrava/Clipbara) | 类 Paste 的剪贴板管理器，支持看板与 Quick Look 预览 | — | Swift | GPL-3.0 | 288 | 2026-12-26 |
| [Pesty](https://github.com/momenbasel/pesty) | 类 Paste 的开源剪贴板管理器，底部滑出式面板 | — | Swift | MIT | 227 | 2026-12-29 |

<a id="productivity-launcher"></a>

### 启动器与命令面板

> 应用启动、文件搜索与命令面板

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Vicinae](https://github.com/vicinaehq/vicinae) | 原生快速的桌面启动器与命令面板，支持扩展，Raycast 的开源替代 [官网](https://vicinae.com) | `brew install --cask vicinae` | C++ | GPL-3.0 | 11k | 2026-12-28 |
| [Cerebro](https://github.com/cerebroapp/cerebro) | 可扩展的桌面启动器，快速搜索应用、文件并执行命令 | `brew install --cask cerebro` | JavaScript | MIT | 8.6k | 2026-12-25 |
| [LaunchNext](https://github.com/RoversX/LaunchNext) | 在新系统上找回经典 Launchpad 启动台体验，高度可定制 | — | Swift | GPL-3.0 | 3.3k | 2026-12-22 |
| [Sol](https://github.com/ospfranco/sol) | macOS 上的启动器与命令面板，快速搜索应用、文件与执行命令 [官网](https://solapp.io) | — | TypeScript | MIT | 3.3k | 2026-12-01 |
| [SuperCmd](https://github.com/SuperCmdLabs/SuperCmd) | 开源启动器，兼容 Raycast 扩展，支持语音与文本工作流 | — | TypeScript | MIT | 3.3k | 2026-07-11 |
| [Quicksilver](https://github.com/quicksilver/Quicksilver) | 经典 macOS 启动器与效率工具，用键盘快速启动应用、操作文件 | `brew install --cask quicksilver` | Objective-C | Apache-2.0 | 3.0k | 2026-12-29 |

<a id="productivity-automation"></a>

### 快捷操作与自动化

> 快捷键、文本扩展、右键菜单与脚本自动化

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Hammerspoon](https://github.com/Hammerspoon/hammerspoon) ⚠️ | 用 Lua 脚本自动化 macOS 的窗口、热键和一切 [官网](https://www.hammerspoon.org) | `brew install --cask hammerspoon` | Objective-C | MIT | 17k | 2026-12-24 |
| [Espanso](https://github.com/espanso/espanso) | 跨平台的文本扩展工具，输入缩写自动展开为完整文本或脚本结果 | `brew install --cask espanso` | Rust | GPL-3.0 | 15k | 2026-12-27 |
| [Keyboard Cowboy](https://github.com/zenangst/keyboardcowboy) | 键盘快捷键自动化工具，把重复操作绑定成快捷键 | `brew install --cask keyboard-cowboy` | Swift | MIT | 2.3k | 2026-12-26 |
| [Thor](https://github.com/gbammc/Thor) | 按一个快捷键即可立刻切换到或唤起指定应用 | `brew install --cask thor` | Swift | MIT | 1.3k | 2026-11-24 |
| [RClick](https://github.com/wflixu/RClick) | 为 Finder 右键菜单添加常用功能 | — | Swift | GPL-3.0 | 1.2k | 2026-12-20 |

<a id="productivity-focus"></a>

### 专注与计时

> 番茄钟、倒计时、休息提醒与网站屏蔽

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Stretchly](https://github.com/hovancik/stretchly) | 定时提醒你站起来休息、活动眼睛 | `brew install --cask stretchly` | JavaScript | BSD-2-Clause | 6.7k | 2026-12-24 |
| [SelfControl](https://github.com/SelfControlApp/selfcontrol) | 在设定时间内屏蔽让自己分心的网站 | `brew install --cask selfcontrol` | Objective-C | GPL-3.0 | 4.4k | 2026-12-25 |
| [TomatoBar](https://github.com/ivoronin/TomatoBar) | 菜单栏里的番茄钟计时器 | `brew install --cask tomatobar` | Swift | MIT | 3.6k | 2026-05-29 |
| [Timer](https://github.com/michaelvillar/timer-app) | 简洁的菜单栏倒计时工具，时间到了会弹出提醒 | `brew install --cask michaelvillar-timer` | Swift | MIT | 2.7k | 2026-05-04 |
| [Deadline](https://github.com/shahriarpshuvo/menu-bar-deadline) | 菜单栏截止日期倒计时应用，支持多任务计时、提醒、语音播报与 iCloud 同步 [官网](https://shahriarpshuvo.github.io/menu-bar-deadline/) | — | Swift | MIT | 1 | 2026-12-23 |

<a id="productivity-timetrack"></a>

### 时间追踪与待办

> 自动记录屏幕活动、应用用时与每日计划

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Super Productivity](https://github.com/super-productivity/super-productivity) | 待办、时间追踪和每日计划合在一起的专注工具 | `brew install --cask super-productivity` | TypeScript | MIT | 25k | 2026-12-30 |
| [ActivityWatch](https://github.com/ActivityWatch/activitywatch) | 自动记录你在各个应用上花了多少时间 [官网](https://activitywatch.net) | `brew install --cask activitywatch` | Python | MPL-2.0 | 20k | 2026-12-29 |
| [Dayflow](https://github.com/JerryZLiu/Dayflow) | 自动记录屏幕活动并生成时间线，帮你回顾一天的工作 | `brew install --cask dayflow` | Swift | MIT | 7.7k | 2026-12-13 |

<a id="productivity-calendar"></a>

### 日历与日程

> 菜单栏日历、会议入口与日程客户端

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [MeetingBar](https://github.com/leits/MeetingBar) | 菜单栏直接进会议，自动抓日历里的会议链接 | `brew install --cask meetingbar` | Swift | Apache-2.0 | 5.4k | 2026-12-28 |
| [Itsycal](https://github.com/sfsam/Itsycal) | 菜单栏里的小日历，点开就是日程 [官网](https://www.mowglii.com/itsycal/) | `brew install --cask itsycal` | Objective-C | MIT | 4.1k | 2026-12-25 |
| [Clendar](https://github.com/vinhnx/Clendar) | 用 SwiftUI 编写的全天候日历客户端，支持菜单栏与桌面小组件 | — | Swift | MIT | 749 | 2026-12-02 |

<a id="productivity-study"></a>

### 学习与课堂

> 课堂录音、本地转录与学习回放

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Lectern](https://github.com/Julian-Schwabecher/lectern) | 面向学生的菜单栏课堂录音与本地转录应用，按课程自动归档讲座内容，支持重点标记、幻灯片对应、全文搜索与分章节回放，数据只留在本机 [官网](https://julian-schwabecher.github.io/lectern/) | — | Swift | MIT | 4 | 2026-12-30 |

<a id="productivity-app-manager"></a>

### 应用与包管理

> 用图形界面管理 Homebrew 应用

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Applite](https://github.com/milanvarady/Applite) | 用图形界面管理 Homebrew Cask 应用，装、升级、卸载都在一个窗口里 [官网](https://applite.app/) | `brew install --cask applite` | Swift | MIT | 7.2k | 2026-09-12 |

<a id="system"></a>

## 🖥️ 系统与硬件

> 系统监控、显示器、鼠标触控板、清理与维护

<a id="system-monitor"></a>

### 系统监控

> CPU、内存、磁盘、网络与温度监控

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| ✨ [Stats](https://github.com/exelban/stats) | 菜单栏里的 macOS 系统监控：CPU、内存、磁盘、网络、温度、风扇 | `brew install --cask stats` | Swift | MIT | 44k | 2026-12-29 |
| [eul](https://github.com/gao-sun/eul) ⏳ | 界面清爽的菜单栏系统监控工具，SwiftUI 编写 | `brew install --cask eul` | Swift | MIT | 10.0k | 2024-05-25 |
| [MenuMeters](https://github.com/yujitach/MenuMeters) | 在菜单栏实时显示 CPU、内存、磁盘与网络占用的系统监控工具 | `brew install --cask menumeters` | Objective-C | GPL-2.0 | 3.1k | 2026-10-28 |
| [Turbo Boost Switcher](https://github.com/rugarciap/Turbo-Boost-Switcher) | 关掉 Turbo Boost 给机器降温省电 | `brew install --cask turbo-boost-switcher` | Objective-C | GPL-2.0 | 1.6k | 2026-11-15 |
| [ftop](https://github.com/Nongfsq/ftop) | 悬浮式系统监控窗口，布局随窗口大小自适应 | `brew install --cask ftop` | Swift | MIT | 471 | 2026-12-29 |

<a id="system-display"></a>

### 显示器控制

> 外接显示器亮度、音量与 HiDPI 缩放

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [MonitorControl](https://github.com/MonitorControl/MonitorControl) | 用键盘快捷键或 Apple 键盘调节外接显示器的亮度与音量 | `brew install --cask monitorcontrol` | Swift | MIT | 35k | 2026-12-20 |
| [Lunar](https://github.com/alin23/lunar) | 外接显示器跟着环境光自动调亮度 [官网](https://lunar.fyi) | `brew install --cask lunar` | Swift | MIT | 5.8k | 2026-10-25 |
| [Crisp](https://github.com/didriksg/Crisp) | 菜单栏调外接显示器的 HiDPI 缩放、亮度和音量 [官网](https://crispmac.app/) | `brew install --cask crisp` | Swift | MIT | 2.9k | 2026-12-29 |

<a id="system-pointing"></a>

### 鼠标与触控板

> 指针速度、滚动方向与手势增强

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [LinearMouse](https://github.com/linearmouse/linearmouse) | 精细调节鼠标与触控板的指针速度、加速曲线和滚动方向 | `brew install --cask linearmouse` | Swift | MIT | 7.4k | 2026-12-29 |
| [Scroll Reverser](https://github.com/pilotmoon/Scroll-Reverser) | 按设备分别设置滚动方向，让鼠标滚轮与触控板互不干扰 | `brew install --cask scroll-reverser` | Objective-C | Apache-2.0 | 3.8k | 2026-11-04 |
| [SensibleSideButtons](https://github.com/archagon/sensible-side-buttons) | 让第三方鼠标的侧键在 macOS 中支持前进和后退导航 | `brew install --cask sensiblesidebuttons` | Objective-C | GPL-2.0 | 2.1k | 2026-09-19 |
| [MiddleDrag](https://github.com/NullPointerDepressiveDisorder/MiddleDrag) | 用三指触控板手势实现鼠标中键点击与拖拽 | `brew install --cask middledrag` | Swift | MIT | 250 | 2026-04-22 |

<a id="system-keyboard"></a>

### 键盘与外设

> 改键、延迟优化与触控反馈

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Karabiner-Elements](https://github.com/pqrs-org/Karabiner-Elements) | 强大的键盘改键工具，支持复杂规则和分层配置 | `brew install --cask karabiner-elements` | C++ | Unlicense | 23k | 2026-12-25 |
| [HapticKey](https://github.com/niw/HapticKey) ⏳ | 敲击 Touch Bar 时提供触觉反馈 | `brew install --cask haptickey` | Objective-C | MIT | 1.7k | 2025-06-17 |
| [CapsLockNoDelay](https://github.com/gkpln3/CapsLockNoDelay) ⏳ | 消除切换大写锁定键时的延迟，打字更快 | `brew install --cask capslocknodelay` | Swift | MIT | 1.0k | 2025-06-18 |

<a id="system-audio"></a>

### 音频与音量

> 分应用音量、系统均衡器与音频录制

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Background Music](https://github.com/kyleneideck/BackgroundMusic) | 自动暂停音乐、单独调节每个应用的音量并录制系统音频 | `brew install --cask background-music` | C++ | GPL-2.0 | 19k | 2026-06-10 |
| [FineTune](https://github.com/ronitsingh10/FineTune) | 菜单栏里的分应用音量控制，支持多设备输出与均衡器 | `brew install --cask finetune` | Swift | GPL-3.0 | 11k | 2026-07-09 |
| [eqMac](https://github.com/bitgapp/eqMac) | 系统级音频均衡器，菜单栏里调音量和音效 | `brew install --cask eqmac` | Swift | Apache-2.0 | 6.9k | 2026-09-19 |

<a id="system-cleanup"></a>

### 磁盘清理与卸载

> 清理缓存、释放空间与卸载应用

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| ✨ [Mole](https://github.com/tw93/Mole) | 开源的 Mac 清理与优化工具，提供命令行与原生应用两种形态 [官网](https://mole.fit) | `brew install mole` | Shell | GPL-3.0 | 79k | 2026-12-30 |
| [PureMac](https://github.com/momenbasel/PureMac) | 无遥测的开源 Mac 清理工具，清理系统与用户缓存 | `brew install --cask puremac` | Swift | MIT | 9.0k | 2026-12-29 |
| [MangoDisk](https://github.com/harry0703/MangoDisk) | 以安全为先的磁盘清理与空间分析工具，先看清再删 [官网](https://mangodisk.app) | `brew install --cask mangodisk` | Rust | GPL-3.0 | 8.1k | 2026-12-26 |
| [Mac Sai](https://github.com/iliyami/MacSai) | Swift 6 编写的免费系统清理工具，扫描垃圾、大文件并提供应用卸载 | `brew install --cask mac-sai` | Swift | BSD-3-Clause | 2.3k | 2026-12-14 |
| [Purge](https://github.com/jithin-sabu/purge-app) | 开源缓存清理工具，把文件移到废纸篓而不是直接删除 | `brew install --cask purge` | Swift | MIT | 2.3k | 2026-12-29 |
| [ClearDisk](https://github.com/bysiber/cleardisk) | 可视化并清理 Xcode、node_modules 等开发者缓存 | — | Swift | MIT | 775 | 2026-09-10 |
| [Fresher](https://github.com/AlexSergey/fresher) | 面向开发者的开源 macOS 磁盘清理工具，用通俗说明标出每个文件的占用与风险等级，覆盖 Xcode、Homebrew、npm、Cargo 等缓存，不联网、删除前逐项确认且可撤销 [官网](https://getfresher.app) | `brew install --cask alexsergey/tap/fresher` | Rust | MIT / Apache-2.0 | 558 | 2026-12-29 |

<a id="system-storage"></a>

### 磁盘与存储

> 空间分析、外接存储与 NTFS 读写

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [NTFSTool](https://github.com/ntfstool/ntfstool) | 在 macOS 上读写 NTFS 磁盘，不需要装内核扩展 [官网](https://ntfstool.com) | `brew install --cask ntfstool` | Swift | MIT | 4.3k | 2026-12-27 |
| [SquirrelDisk](https://github.com/adileo/squirreldisk) | 磁盘占用分析工具，用旭日图和矩形树图展示空间去向 | — | Rust | AGPL-3.0 | 2.8k | 2026-12-16 |
| [AppPorts](https://github.com/wzh4869/AppPorts) | 把应用迁移到外接存储并保持启动链接，释放本地磁盘 | — | Swift | GPL-3.0 | 2.4k | 2026-12-29 |

<a id="system-hardware"></a>

### 硬件与接口

> USB-C 等硬件接口信息查看

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [WhatCable](https://github.com/darrylmorley/whatcable) | 菜单栏用大白话告诉你每个 USB-C 口接了什么、能跑多快 [官网](https://whatcable.uk) | `brew install --cask whatcable` | Swift | MIT | 9.6k | 2026-12-21 |

<a id="system-appearance"></a>

### 界面与屏保

> 菜单栏图标收纳与动态视频屏保

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Thaw](https://github.com/thaw-app/Thaw) | 开源菜单栏图标管理器，把不常用的图标收起来 [官网](https://www.getthaw.app) | `brew install --cask thaw` | Swift | GPL-3.0 | 13k | 2026-12-30 |
| [Aerial](https://github.com/AerialScreensaver/Aerial) | 把 Apple TV 航拍视频设为 macOS 动态屏保的经典开源项目 | `brew install --cask aerial` | Swift | MIT | 725 | 2026-12-23 |

<a id="system-upgrade"></a>

### 系统升级与兼容

> 让老款 Mac 升级到新版 macOS

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [OpenCore Legacy Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher) | 让官方已放弃的老款 Mac 升级到新版 macOS [官网](https://dortania.github.io/OpenCore-Legacy-Patcher/) | — | Python | BSD-4-Clause | 19k | 2026-12-27 |

<a id="developer"></a>

## 🛠️ 开发者工具

> 终端、编辑器、数据库客户端、调试与构建工具

<a id="developer-editor"></a>

### 代码编辑器

> 原生与轻量代码编辑器

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Zed](https://github.com/zed-industries/zed) | Rust 编写的高性能多人协作代码编辑器，内置 AI 辅助 [官网](https://zed.dev) | `brew install --cask zed` | Rust | GPL-3.0 / Apache-2.0 | 98k | 2026-12-29 |
| [VSCodium](https://github.com/VSCodium/vscodium) | 去掉微软品牌与遥测的 VS Code 构建 [官网](https://vscodium.com/) | `brew install --cask vscodium` | Shell | MIT | 35k | 2026-12-30 |
| [CodeEdit](https://github.com/CodeEditApp/CodeEdit) | 原生 macOS 代码编辑器，目标是替代臃肿的 Electron 编辑器 | `brew install --cask codeedit` | Swift | MIT | 23k | 2026-10-17 |
| [Winc](https://github.com/DEEIX-AI/Winc) | 用 Rust 与自研 CPUI 界面库打造的轻量桌面代码编辑器，约 0.1 秒启动、可流畅打开 GB 级大文件，内置 LSP、Git、终端、Markdown/PDF 预览与 SSH 远程 [官网](https://winc.si/) | `brew install --cask winc` | Rust | GPL-3.0 | 8.8k | 2026-12-30 |
| [MacVim](https://github.com/macvim-dev/macvim) | Vim 的 macOS 图形版，完整支持 Vim 生态与插件 [官网](https://macvim.org) | `brew install macvim` | Vim Script | Vim | 7.9k | 2026-12-25 |
| [VimR](https://github.com/qvacua/vimr) | macOS 上的 Neovim 图形前端 | `brew install --cask vimr` | Swift | MIT | 7.0k | 2026-12-10 |
| [SubEthaEdit](https://github.com/subethaedit/SubEthaEdit) | 支持多人实时协作的纯文本编辑器，适合结对编程与同步写作 | `brew install --cask subethaedit` | Objective-C | MIT | 1.4k | 2026-11-29 |

<a id="developer-terminal"></a>

### 终端模拟器

> 终端与多路复用工具

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Tabby](https://github.com/Eugeny/tabby) | 跨平台终端，内置 SSH 连接、标签分屏与高度自定义 [官网](https://tabby.sh) | `brew install --cask tabby` | TypeScript | MIT | 76k | 2026-12-23 |
| [Alacritty](https://github.com/alacritty/alacritty) | 基于 OpenGL 的高性能跨平台终端模拟器 | `brew install --cask alacritty` | Rust | Apache-2.0 | 67k | 2026-12-20 |
| ✨ [Ghostty](https://github.com/ghostty-org/ghostty) | 由 Zig 编写的快速、原生、跨平台终端模拟器，原生支持 macOS [官网](https://ghostty.org) | `brew install --cask ghostty` | Zig | MIT | 66k | 2026-12-30 |
| [kitty](https://github.com/kovidgoyal/kitty) | 基于 GPU 加速的终端模拟器，支持图片显示、连字与分屏布局 [官网](https://sw.kovidgoyal.net/kitty/) | `brew install --cask kitty` | Go | GPL-3.0 | 36k | 2026-12-30 |
| [WezTerm](https://github.com/wezterm/wezterm) | Rust 编写的跨平台终端与多路复用器，配置能力极强 | `brew install --cask wezterm` | Rust | MIT | 30k | 2026-12-28 |
| [cmux](https://github.com/manaflow-ai/cmux) | 基于 Ghostty 的 macOS 终端，支持垂直标签和任务通知 [官网](https://cmux.com) | `brew install --cask cmux` | Swift | GPL-3.0 | 29k | 2026-12-30 |
| [Wave](https://github.com/wavetermdev/waveterm) | 开源终端，内置文件预览、网页浏览与 AI 助手 [官网](https://waveterm.dev) | `brew install --cask wave` | Go | Apache-2.0 | 23k | 2026-12-23 |
| ✨ [iTerm2](https://github.com/gnachman/iTerm2) | macOS 上功能最全面的终端模拟器，支持分屏、搜索、SSH 集成 [官网](https://iterm2.com) | `brew install --cask iterm2` | Swift | GPL-2.0 | 18k | 2026-12-30 |
| [tty7](https://github.com/l0ng-ai/tty7) | GPU 渲染的常驻终端，会话在退出应用后依然存活 | — | Rust | Apache-2.0 | 1.6k | 2026-12-24 |

<a id="developer-ai-coding"></a>

### AI 编程工具

> 管理 AI 编程助手配置与会话的工作台

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [CC-Switch](https://github.com/farion1231/cc-switch) | 管理和切换 Claude Code、Codex、OpenCode 等 AI 编程助手的配置与账号 | `brew install --cask cc-switch` | Rust | MIT | 165k | 2026-12-30 |
| [Muxy](https://github.com/muxy-app/muxy) | 管理 AI 编程会话的图形终端，支持分屏与 Git 集成 | — | Rust | Apache-2.0 | 2.4k | 2026-12-30 |
| [Runner](https://github.com/yicheng47/runner) | 让 Claude Code、Codex 等命令行智能体在同一任务上协作的工作台 | — | Rust | MIT | 696 | 2026-12-30 |
| [Calyx](https://github.com/yuuichieguchi/Calyx) | 并行运行与看管多个编程智能体的原生终端 | `brew install --cask calyx` | Swift | MIT | 376 | 2026-12-24 |

<a id="developer-database"></a>

### 数据库客户端

> SQL、Redis 等数据库图形管理工具

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [DBeaver](https://github.com/dbeaver/dbeaver) | 通用数据库客户端，主流数据库几乎都支持 | `brew install --cask dbeaver-community` | Java | Apache-2.0 | 53k | 2026-12-30 |
| [Another Redis Desktop Manager](https://github.com/qishibo/AnotherRedisDesktopManager) | 更快更稳的 Redis 图形客户端，支持集群与多种数据结构 | `brew install --cask another-redis-desktop-manager` | JavaScript | MIT | 35k | 2026-12-30 |
| [Sequel Ace](https://github.com/Sequel-Ace/Sequel-Ace) | 原生 macOS 的 MySQL / MariaDB 数据库客户端 | `brew install --cask sequel-ace` | Objective-C | MIT | 7.6k | 2026-12-28 |
| [DbGate](https://github.com/dbgate/dbgate) | 支持 MySQL、PostgreSQL、SQL Server、MongoDB、SQLite 的数据库管理客户端 | `brew install --cask dbgate` | JavaScript | GPL-3.0 | 7.4k | 2026-12-20 |
| [TablePro](https://github.com/TableProApp/TablePro) | 原生 macOS 数据库客户端，MySQL、PostgreSQL、SQLite 都能连 [官网](https://tablepro.app) | `brew install --cask tablepro` | Swift | AGPL-3.0 | 6.7k | 2026-12-30 |
| [Postbird](https://github.com/Paxa/postbird) | 轻量级 PostgreSQL 图形客户端，方便日常查询与数据编辑 | `brew install --cask postbird` | TypeScript | MIT | 1.7k | 2026-12-12 |
| [Bdash](https://github.com/bdash-app/bdash) | 轻量 SQL 客户端，支持 MySQL、PostgreSQL 与 BigQuery | `brew install --cask bdash` | TypeScript | MIT | 1.5k | 2026-12-10 |
| [redis-pro](https://github.com/cmushroom/redis-pro) | SwiftUI 编写的 Redis 桌面管理工具，支持深色模式 | `brew install --cask redis-pro` | Swift | GPL-3.0 | 680 | 2026-03-03 |

<a id="developer-git"></a>

### Git 与版本控制

> Git 图形客户端、GitHub 通知与 SSH 密钥管理

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [GitHub Desktop](https://github.com/desktop/desktop) | GitHub 官方桌面客户端，分支、提交、PR 都能点 [官网](https://github.com/apps/desktop) | `brew install --cask github` | TypeScript | MIT | 22k | 2026-12-30 |
| [GitUp](https://github.com/git-up/GitUp) | 图形化 Git 客户端，专注把提交历史看清楚 | — | Objective-C | GPL-3.0 | 12k | 2026-12-07 |
| [Gitify](https://github.com/gitify-app/gitify) | 常驻菜单栏的 GitHub 通知工具，随时查看未读 issue 与 PR | `brew install --cask gitify` | TypeScript | MIT | 5.4k | 2026-12-28 |
| [GitAhead](https://github.com/gitahead/gitahead) | 图形化 Git 客户端，直观查看分支历史、提交记录与文件差异 | `brew install --cask gitahead` | C++ | MIT | 2.0k | 2026-10-12 |
| [Changes](https://github.com/maoyama/Changes) | 图形化 Git 客户端，用清晰界面与 AI 辅助替代命令行 | `brew install --cask changes` | Swift | MIT | 353 | 2026-11-03 |
| [SSH Keys Manager](https://github.com/Stmol/ssh-keys-manager-macos-app) | 管理本机 SSH 密钥与 Git 身份的原生应用 | — | Swift | MIT | 270 | 2026-12-29 |
| [Switzy](https://github.com/yefga/Switzy) | 切换 Git 身份并管理 SSH 密钥的工具 | — | Swift | MIT | 228 | 2026-12-24 |

<a id="developer-virt"></a>

### 虚拟机与容器

> 运行其他系统、Linux 图形应用与容器

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [UTM](https://github.com/utmapp/UTM) | 在 Mac 上跑 Windows、Linux 虚拟机的图形界面 [官网](https://getutm.app) | `brew install --cask utm` | Swift | Apache-2.0 | 38k | 2026-11-18 |
| [VirtualBuddy](https://github.com/insidegui/VirtualBuddy) | 在 Apple Silicon 上虚拟化运行 macOS 与 ARM Linux 的图形工具 | `brew install --cask virtualbuddy` | Swift | BSD-2-Clause | 9.3k | 2026-12-23 |
| [Cocoa-Way](https://github.com/J-x-Z/cocoa-way) | 用原生 Metal 的 Wayland 合成器在 macOS 上运行 Linux 图形应用 | — | Rust | GPL-3.0 | 1.1k | 2026-12-28 |
| [Mocker](https://github.com/us/mocker) | 基于 Apple 容器化框架的容器管理工具 | — | Swift | AGPL-3.0 | 374 | 2026-10-28 |

<a id="developer-api"></a>

### 网络与接口调试

> REST/GraphQL、MQTT 与 HTTP 抓包调试

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Insomnia](https://github.com/Kong/insomnia) | REST、GraphQL 与 gRPC 的接口调试客户端 | `brew install --cask insomnia` | TypeScript | Apache-2.0 | 40k | 2026-12-30 |
| [MQTTX](https://github.com/emqx/MQTTX) | MQTT 5.0 桌面客户端，调试物联网消息很方便 | `brew install --cask mqttx` | TypeScript | Apache-2.0 | 5.1k | 2026-12-30 |
| [HTTP Toolkit](https://github.com/httptoolkit/httptoolkit-desktop) | 拦截、调试和模拟 HTTP(S) 请求的跨平台抓包工具，带图形界面 | `brew install --cask http-toolkit` | TypeScript | AGPL-3.0 | 746 | 2026-12-23 |

<a id="developer-mobile"></a>

### 移动与 Apple 开发

> Xcode 管理、模拟器、投屏调试与资源提取

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Xcodes](https://github.com/XcodesOrg/XcodesApp) | 一键安装并在多个 Xcode 版本之间切换 | — | Swift | MIT | 8.7k | 2026-11-24 |
| [MiniSim](https://github.com/okwasniewski/MiniSim) | 菜单栏里快速启动 iOS 与 Android 模拟器 [官网](https://www.minisim.app/) | `brew install --cask minisim` | Swift | MIT | 3.2k | 2026-12-07 |
| [Asset Catalog Tinkerer](https://github.com/insidegui/AssetCatalogTinkerer) | 打开 .car 资源目录，浏览并导出其中的图片与图标资源 | `brew install --cask asset-catalog-tinkerer` | Swift | BSD-2-Clause | 2.9k | 2026-04-27 |
| [Device Hub Pro](https://github.com/gitemre/device-hub-pro) | 镜像、控制与测试安卓模拟器、手机和 iOS 模拟器 | — | Swift | MIT | 226 | 2026-12-23 |

<a id="developer-reverse"></a>

### 逆向与二进制

> 十六进制编辑与二进制分析

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [ImHex](https://github.com/WerWolv/ImHex) | 面向逆向工程的十六进制编辑器 [官网](https://imhex.werwolv.net/) | `brew install --cask imhex` | C++ | GPL-2.0 | 57k | 2026-12-22 |
| [Eleven](https://github.com/Zfinix/eleven) | 面向逆向工程的图形工具，可让 AI 智能体读取与修改二进制 | — | TypeScript | Apache-2.0 | 1.1k | 2026-12-28 |

<a id="developer-debugging"></a>

### 调试与排错

> 剪贴板查看、崩溃日志符号化与端口管理

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Port Killer](https://github.com/productdevbook/port-killer) | 跨平台的端口管理工具，快速查看并结束占用端口的进程 | `brew install --cask portkiller` | Swift | MIT | 5.2k | 2026-12-03 |
| [Pasteboard Viewer](https://github.com/sindresorhus/Pasteboard-Viewer) | 查看系统剪贴板各层内容的调试工具 | — | Swift | MIT | 870 | 2026-03-30 |
| [SYM](https://github.com/zqqf16/SYM) | 图形化的 iOS 崩溃日志符号化工具 | — | Swift | MIT | 607 | 2026-08-28 |

<a id="developer-embedded"></a>

### 嵌入式与工具链

> AURIX/TriCore 交叉编译、调试与烧录

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [TricoreKit](https://github.com/winterlzd/tricore-gcc-macos-arm64) | 面向 Apple Silicon 的英飞凌 AURIX（TriCore）开发工具链，含原生桌面应用与 aurix CLI，支持编译、离线预演、在线调试和 PFlash 烧录 | — | Python | — | 0 | 2026-12-24 |

<a id="developer-workflow"></a>

### 开发辅助

> 文件管理、配置编辑、文本对比、代码片段与终端入口

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Yazi](https://github.com/sxyazi/yazi) | Rust 编写的极速终端文件管理器，异步 I/O、预览能力丰富 | `brew install yazi` | Rust | MIT | 44k | 2026-12-29 |
| [Lepton](https://github.com/hackjutsu/Lepton) | 跨平台代码片段管理器，把常用命令与代码片段存入 Gist 一键调用 | `brew install --cask lepton` | JavaScript | MIT | 10k | 2026-12-18 |
| [OpenInTerminal](https://github.com/Ji4n1ng/OpenInTerminal) | Finder 工具栏与右键菜单扩展，一键在终端或编辑器中打开当前目录 | `brew install --cask openinterminal` | Swift | MIT | 7.1k | 2026-12-05 |
| [Configs](https://github.com/iHongRen/configEditor) | 配置文件管理工具，快速查看、编辑与管理各类配置 | — | Swift | Apache-2.0 | 286 | 2026-05-17 |
| [Medio](https://github.com/nuance-dev/medio) | 轻量的文本对比工具，实时高亮差异 | — | Swift | MIT | 237 | 2026-12-28 |

<a id="developer-packaging"></a>

### 打包与分发

> 把网页或脚本打包成原生应用

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Pake](https://github.com/tw93/Pake) | 一条命令把任意网页打包成轻量的桌面应用，体积远小于 Electron | `brew install pake` | Rust | GPL-3.0 | 65k | 2026-12-29 |
| [Platypus](https://github.com/sveinbjornt/Platypus) | 把命令行脚本打包成原生 macOS 应用的开发工具 | `brew install --cask platypus` | Objective-C | BSD-3-Clause | 3.5k | 2026-05-13 |

<a id="media"></a>

## 🎬 影音播放与处理

> 播放器、录屏、转码、音频编辑

<a id="media-video"></a>

### 视频播放器

> 本地与在线视频播放、家庭影音中心

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| ✨ [IINA](https://github.com/iina/iina) | 为 macOS 打造的现代视频播放器，基于 mpv，界面原生 [官网](https://iina.io) | `brew install --cask iina` | Swift | GPL-3.0 | 48k | 2026-12-29 |
| [Kazumi](https://github.com/Predidit/Kazumi) | 基于自定义规则的番剧采集与在线观看应用，支持弹幕 | — | Dart | GPL-3.0 | 47k | 2026-12-30 |
| [Kodi](https://github.com/xbmc/xbmc) | 老牌家庭影院与媒体中心 [官网](https://kodi.tv/) | `brew install --cask kodi` | C++ | GPL-2.0 | 22k | 2026-12-30 |
| [VLC](https://github.com/videolan/vlc) | 老牌开源跨平台多媒体播放器，几乎支持所有格式 [官网](https://www.videolan.org/vlc/) | `brew install --cask vlc` | C | GPL-2.0 | 21k | 2026-12-29 |
| [WWDC](https://github.com/insidegui/WWDC) | 非官方的 WWDC 应用，可观看与下载历年开发者大会视频 | `brew install --cask wwdc` | Swift | BSD-2-Clause | 8.7k | 2026-06-17 |

<a id="media-music"></a>

### 音乐播放器

> 本地与流媒体音乐播放

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Spotube](https://github.com/team-spotube/spotube) | 开源的 Spotify 客户端，无需账号即可播放，跨平台 | — | Kotlin | AGPL-3.0 | 52k | 2026-12-27 |
| [YesPlayMusic](https://github.com/qier222/YesPlayMusic) | 第三方网易云音乐桌面客户端，界面清爽 [官网](https://yesplaymusic.0xtangerine.com) | `brew install --cask yesplaymusic` | Go | GPL-3.0 | 34k | 2026-12-29 |
| [Spotifast](https://github.com/crmne/spotifast) | Rust 写的原生 Spotify 客户端，启动快、占用低 [官网](https://spotifast.rocks) | — | Rust | MIT | 13k | 2026-12-29 |
| [ytm-rs](https://github.com/grapedjuice/ytm-rs) | 原生 YouTube Music 桌面客户端，带全局媒体键支持 [官网](https://grapedjuice.github.io/ytm-rs) | — | Rust | GPL-3.0 | 7.1k | 2026-12-30 |
| [Clementine](https://github.com/clementine-player/Clementine) | 音乐播放器与曲库管理工具 [官网](https://www.clementine-player.org/) | `brew install --cask clementine` | C++ | GPL-3.0 | 4.3k | 2026-12-30 |
| [Kaset](https://github.com/sozercan/kaset) | 原生的 YouTube Music 客户端 | — | Swift | MIT | 2.8k | 2026-12-29 |
| [Petrichor](https://github.com/kushalpandya/Petrichor) | 离线音乐播放器，支持多种格式、歌词与播放列表 | `brew install --cask petrichor` | Swift | MIT | 1.8k | 2026-12-22 |
| [Cog](https://github.com/losnoco/Cog) | 轻巧的无损音频播放器 [官网](https://cogx.org/) | — | C | GPL-2.0 | 1.1k | 2026-12-24 |

<a id="media-lyrics"></a>

### 歌词与音乐控制

> 滚动歌词与菜单栏音乐控制

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [LyricsX](https://github.com/ddddxxx/LyricsX) | 为 Apple Music、Spotify 匹配并显示滚动歌词的菜单栏应用 | `brew install --cask lyricsx` | Swift | MPL-2.0 | 5.3k | 2026-07-22 |
| [SpotMenu](https://github.com/kmikiy/SpotMenu) | 在菜单栏控制 Spotify 与 Apple Music 播放 | `brew install --cask spotmenu` | Swift | MIT | 3.1k | 2026-12-26 |
| [Lyrimuse](https://github.com/Yudaotor/lyrimuse) | 逐字同步歌词应用，支持 Apple Music、Spotify、QQ 音乐、网易云 | — | Swift | GPL-3.0 | 640 | 2026-12-30 |

<a id="media-recording"></a>

### 录屏与演示

> 屏幕录制、直播推流与产品演示视频

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| ✨ [OBS Studio](https://github.com/obsproject/obs-studio) | 录屏与直播推流的事实标准，支持多场景与丰富插件 [官网](https://obsproject.com) | `brew install --cask obs` | C | GPL-2.0 | 82k | 2026-12-30 |
| [Recordly](https://github.com/webadderallorg/Recordly) | 录屏后自动加缩放和光标特效，不剪辑也能出演示视频 [官网](https://recordly.dev) | `brew install --cask recordly` | TypeScript | AGPL-3.0 | 39k | 2026-12-30 |
| [OpenScreen](https://github.com/getopenscreen/openscreen) | 制作产品演示视频的录屏工具，GPU 加速、无水印 [官网](https://openscreen.so) | `brew install --cask openscreen` | TypeScript | MIT | 10k | 2026-12-30 |
| [QuickRecorder](https://github.com/lihaoyun6/QuickRecorder) ⏳ | 轻量的 macOS 录屏工具，支持窗口录制、音频采集与高帧率 | — | Swift | AGPL-3.0 | 8.9k | 2025-06-11 |

<a id="media-transcode"></a>

### 压缩与转码

> 视频转码、压缩、GIF 与音频格式转换

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [HandBrake](https://github.com/HandBrake/HandBrake) | 图形化的视频转码工具，适合批量压缩与格式转换 [官网](https://handbrake.fr) | `brew install --cask handbrake-app` | C | GPL-2.0 | 26k | 2026-12-29 |
| [Gifski](https://github.com/sindresorhus/Gifski) | 把视频转成高质量 GIF，画质损失小 | — | Swift | MIT | 8.6k | 2026-09-11 |
| [CompressO](https://github.com/codeforreal1/compressO) | 把视频、图片、音频压缩到更小体积的开源工具 | — | TypeScript | AGPL-3.0 | 5.2k | 2026-12-26 |
| [fre:ac](https://github.com/enzo1982/freac) | 音频格式转换与 CD 抓轨工具 | `brew install --cask freac` | C++ | GPL-2.0 | 2.1k | 2026-12-25 |

<a id="media-editing"></a>

### 剪辑与音频编辑

> 无损剪切、视频剪辑与多轨音频编辑

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [LosslessCut](https://github.com/mifi/lossless-cut) | 不重新编码即可无损剪切、合并音视频文件 | `brew install --cask losslesscut` | TypeScript | GPL-2.0 | 48k | 2026-12-30 |
| [Audacity](https://github.com/audacity/audacity) | 多轨音频编辑与录音软件，适合播客与简单剪辑 [官网](https://www.audacityteam.org) | `brew install --cask audacity` | C++ | GPL-3.0 | 20k | 2026-12-29 |
| [Palmier Pro](https://github.com/palmier-io/palmier-pro) | 为 AI 生成素材打造的 macOS 视频剪辑器 [官网](https://palmier.io) | `brew install --cask palmier-pro` | Swift | GPL-3.0 | 15k | 2026-12-22 |

<a id="media-subtitle"></a>

### 字幕处理

> 视频转字幕、翻译与 AI 配音

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [SmartSub](https://github.com/buxuku/SmartSub) | 视频转字幕、翻译、AI 配音与字幕烧录的一站式桌面工具 [官网](https://smartsub.linxiaodong.com) | — | TypeScript | MIT | 6.5k | 2026-12-23 |

<a id="media-podcast"></a>

### 播客客户端

> 播客订阅、下载与同步

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [gPodder](https://github.com/gpodder/gpodder) | 开源播客客户端，订阅、下载、同步 [官网](https://gpodder.github.io/) | `brew install --cask gpodder` | Python | GPL-3.0 | 1.5k | 2026-12-29 |

<a id="media-streaming"></a>

### 流媒体下载

> 边下边播的种子流媒体客户端

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [WebTorrent Desktop](https://github.com/webtorrent/webtorrent-desktop) | 边下边播的种子流媒体客户端 | `brew install --cask webtorrent` | JavaScript | MIT | 10k | 2026-12-29 |

<a id="notes"></a>

## 📚 笔记与阅读

> Markdown 编辑器、知识库、RSS 阅读器、电子书

<a id="notes-markdown"></a>

### Markdown 编辑器

> 专注写作的 Markdown 编辑与实时预览

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| ✨ [MarkText](https://github.com/marktext/marktext) | 简洁优雅的实时预览 Markdown 编辑器 [官网](https://marktext.app) | `brew install --cask mark-text` | TypeScript | MIT | 65k | 2026-12-16 |
| [MiaoYan](https://github.com/tw93/MiaoYan) | 轻量 Markdown 笔记，分栏预览、支持 LaTeX [官网](https://miaoyan.app/) | `brew install --cask miaoyan` | Swift | MIT | 8.9k | 2026-12-29 |
| [MarkEdit](https://github.com/MarkEdit-app/MarkEdit) | 原生轻量的 Markdown 编辑器，打开就能写 [官网](https://annexedit.com/) | `brew install --cask markedit` | Swift | MIT | 6.2k | 2026-12-30 |
| [quiet.md](https://github.com/s1dashu/quiet-md) | 轻快的原生 Markdown 笔记与富文本编辑器 [官网](https://quiet.md) | `brew install --cask quiet-md` | Rust | MIT | 4.9k | 2026-12-29 |
| [Edmund](https://github.com/I7T5/Edmund) | 极简原生 Markdown 编辑器，实时预览，直接编辑现有文件 | — | Swift | Apache-2.0 | 289 | 2026-12-01 |

<a id="notes-notes"></a>

### 笔记与知识库

> 双向链接、加密与本地笔记管理

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Joplin](https://github.com/laurent22/joplin) | 端到端加密的笔记与待办应用，支持自建同步服务 [官网](https://joplinapp.org) | `brew install --cask joplin` | TypeScript | AGPL-3.0 | 58k | 2026-12-30 |
| ✨ [Logseq](https://github.com/logseq/logseq) | 面向知识管理的双链大纲笔记工具，支持本地 Markdown 文件 [官网](https://logseq.com) | `brew install --cask logseq` | Clojure | AGPL-3.0 | 46k | 2026-12-30 |
| [Notesnook](https://github.com/streetwriters/notesnook) | 端到端加密的笔记应用，Evernote 的替代品 [官网](https://notesnook.com) | `brew install --cask notesnook` | TypeScript | GPL-3.0 | 15k | 2026-12-30 |
| [NoteGen](https://github.com/codexu/note-gen) | 本地优先的 Markdown 笔记应用，用 AI 把零散信息整理成结构化文档 | — | TypeScript | GPL-3.0 | 13k | 2026-12-27 |
| [FSNotes](https://github.com/glushchenko/fsnotes) | macOS 上的纯文本与 Markdown 笔记管理器 | `brew install --cask fsnotes` | Swift | MIT | 7.7k | 2026-12-26 |
| [Standard Notes](https://github.com/standardnotes/app) | 端到端加密的笔记应用，跨设备同步，注重长期数据安全与隐私 | `brew install --cask standard-notes` | TypeScript | AGPL-3.0 | 6.8k | 2026-12-29 |
| [QOwnNotes](https://github.com/pbek/QOwnNotes) | 纯文本 Markdown 笔记与待办管理，支持 ownCloud 和 Nextcloud 同步 | `brew install --cask qownnotes` | C++ | GPL-2.0 | 6.0k | 2026-12-29 |
| [Simplenote](https://github.com/Automattic/simplenote-macos) | 极简跨平台笔记应用，支持标签、Markdown 与多端同步 | — | Swift | GPL-2.0 | 1.6k | 2026-12-28 |
| [Stik](https://github.com/0xMassi/stik_app) | 快捷键速记的 Markdown 笔记应用，支持 AI 语义搜索 | — | TypeScript | MIT | 283 | 2026-12-01 |

<a id="notes-academic"></a>

### 学术与写作

> 文献管理、学术写作与 AI 小说创作

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Zotero](https://github.com/zotero/zotero) | 文献管理与引文工具，学术写作必备 [官网](https://www.zotero.org) | `brew install --cask zotero` | JavaScript | AGPL-3.0 | 16k | 2026-12-30 |
| [Zettlr](https://github.com/Zettlr/Zettlr) | 面向学术写作的 Markdown 编辑器，支持引用与导出 [官网](https://www.zettlr.com/) | `brew install --cask zettlr` | TypeScript | GPL-3.0 | 14k | 2026-12-29 |
| [Pagekin](https://github.com/EthanYoQ/Pagekin) | 免费的 AI 小说写作工具，适合长篇与网文创作 | — | TypeScript | GPL-3.0 | 4.0k | 2026-12-30 |

<a id="notes-ebook"></a>

### 电子书

> 电子书管理、格式转换与阅读器

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Koodo Reader](https://github.com/koodo-reader/koodo-reader) | 电子书管理与阅读器，多格式、可同步 [官网](https://koodoreader.com) | `brew install --cask koodo-reader` | JavaScript | AGPL-3.0 | 29k | 2026-12-30 |
| [Readest](https://github.com/readest/readest) | 现代电子书阅读器，支持 EPUB、PDF、笔记与多端同步 [官网](https://readest.com) | `brew install --cask readest` | TypeScript | AGPL-3.0 | 28k | 2026-12-30 |
| [calibre](https://github.com/kovidgoyal/calibre) | 电子书管理与格式转换工具，支持书库同步到设备 [官网](https://calibre-ebook.com) | `brew install --cask calibre` | Python | GPL-3.0 | 27k | 2026-12-30 |
| [Torto](https://github.com/TortoTech/torto) | 本地优先的开源电子书阅读器，支持 EPUB、MOBI、AZW3、PDF、CBZ 等格式，提供专注模式、高亮批注与 WebDAV 同步，可选接入 AI 翻译与排版 [官网](https://tortotech.github.io/) | — | Rust | AGPL-3.0-only | 374 | 2026-12-29 |

<a id="notes-rss"></a>

### RSS 订阅阅读

> RSS/Atom 阅读器与 AI 信息聚合

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Folo](https://github.com/RSSNext/Folo) | 新一代信息浏览器，聚合 RSS 订阅并提供 AI 摘要 [官网](https://folo.is) | `brew install --cask folo` | TypeScript | AGPL-3.0 | 40k | 2026-12-29 |
| [NetNewsWire](https://github.com/Ranchero-Software/NetNewsWire) | 原生 macOS RSS 阅读器，支持 iCloud 同步 [官网](https://netnewswire.com) | `brew install --cask netnewswire` | Swift | MIT | 11k | 2026-12-29 |
| [Vienna](https://github.com/ViennaRSS/vienna-rss) | 经典 macOS RSS/Atom 阅读器，支持智能分组、自动刷新与样式自定义 | `brew install --cask vienna` | Objective-C | Apache-2.0 | 2.0k | 2026-12-23 |
| [Papr](https://github.com/l0ng-ai/papr) | 原生 RSS 阅读器，排版可调、键盘优先 | — | Rust | MIT | 623 | 2026-12-28 |
| [Saga Reader](https://github.com/sopaco/saga-reader) | AI 驱动的网页与 RSS 阅读器，自动提炼要点 | — | Rust | MIT | 515 | 2026-07-11 |

<a id="notes-handwriting"></a>

### 手写与批注

> 手写笔记与 PDF 批注

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Xournal++](https://github.com/xournalpp/xournalpp) | 手写笔记与 PDF 批注工具，支持压感手写笔、图层与无限画布 | `brew install --cask xournal++` | C++ | GPL-2.0 | 16k | 2026-12-27 |

<a id="communication"></a>

## 💬 通讯与邮件

> 即时通讯、邮件客户端、团队协作

<a id="communication-email"></a>

### 邮件客户端

> 多账户、统一收件箱与 AI 邮件助手

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Mailspring](https://github.com/Foundry376/Mailspring) | 界面现代的开源邮件客户端，支持统一收件箱与邮件追踪 [官网](https://getmailspring.com) | `brew install --cask mailspring` | TypeScript | GPL-3.0 | 18k | 2026-12-24 |
| [ElectronMail](https://github.com/vladimiry/ElectronMail) | ProtonMail 的第三方桌面客户端 | `brew install --cask electronmail` | TypeScript | GPL-3.0 | 1.7k | 2026-12-16 |
| [Thunderbird](https://github.com/thunderbird/thunderbird-desktop) | Mozilla 出品的开源邮件客户端，支持多账户、日历与扩展 [官网](https://www.thunderbird.net) | `brew install --cask thunderbird` | JavaScript | MPL-2.0 | 310 | 2026-12-29 |
| [GigaMail](https://github.com/adecubed/gigamail) | 把 Gmail、Outlook 与任意 IMAP 邮箱汇入统一收件箱的开源桌面邮件客户端，可让 Claude、ChatGPT 等 AI 智能体搜索、起草邮件，发送前须经你确认 [官网](https://gigamail.ai) | — | Python | AGPL-3.0 | 55 | 2026-12-29 |

<a id="communication-im"></a>

### 即时通讯

> 加密聊天、去中心化协议与桌面客户端

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [bitchat](https://github.com/permissionlesstech/bitchat) | 蓝牙 Mesh 点对点聊天，不走网络、不要账号，IRC 风格 | — | Swift | Unlicense | 37k | 2026-12-29 |
| ✨ [Telegram Desktop](https://github.com/telegramdesktop/tdesktop) | Telegram 官方桌面客户端 [官网](https://desktop.telegram.org/) | `brew install --cask telegram` | C++ | GPL-3.0 | 34k | 2026-12-29 |
| [Signal Desktop](https://github.com/signalapp/Signal-Desktop) | 端到端加密通讯应用 Signal 的桌面客户端 [官网](https://signal.org) | `brew install --cask signal` | TypeScript | AGPL-3.0 | 17k | 2026-12-29 |
| [Element](https://github.com/element-hq/element-web) | Matrix 去中心化通讯协议的官方客户端，桌面端与网页端共用同一仓库 [官网](https://element.io) | `brew install --cask element` | TypeScript | AGPL-3.0 | 14k | 2026-12-30 |
| [Caprine](https://github.com/sindresorhus/caprine) | 注重隐私的第三方 Facebook Messenger 桌面客户端 [官网](https://caprine.app) | `brew install --cask caprine` | TypeScript | MIT | 7.4k | 2026-01-02 |
| [Wire](https://github.com/wireapp/wire-desktop) | 端到端加密的团队通讯客户端，支持消息、语音通话与文件分享 | — | TypeScript | GPL-3.0 | 1.1k | 2026-12-26 |

<a id="communication-team"></a>

### 团队协作

> 自建团队聊天与协作

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Rocket.Chat](https://github.com/RocketChat/Rocket.Chat.Electron) | 开源团队聊天客户端，可连接自建服务器，Slack 的开源替代品 | `brew install --cask rocket-chat` | TypeScript | MIT | 1.7k | 2026-12-30 |

<a id="communication-voip"></a>

### 网络电话

> SIP 软电话与通话管理

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Telephone](https://github.com/64characters/Telephone) | 轻量级 SIP 网络电话软电话，支持多账号与通话记录 | — | Swift | GPL-3.0 | 1.2k | 2026-10-13 |

<a id="communication-aggregator"></a>

### 聚合聊天

> 把多个聊天服务聚合到一个窗口

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Franz](https://github.com/meetfranz/franz) | 把多个聊天服务聚合到一个窗口里 | `brew install --cask franz` | JavaScript | Apache-2.0 | 4.7k | 2026-06-12 |

<a id="ai"></a>

## 🤖 AI 客户端

> 本地大模型、AI 聊天与智能体客户端

<a id="ai-chat"></a>

### AI 助手与知识库

> 多模型桌面客户端、本地助手与 RAG 知识库

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) | 把私有文档接入大模型的本地知识库应用，支持多种向量库与模型 [官网](https://anythingllm.com) | `brew install --cask anythingllm` | JavaScript | MIT | 70k | 2026-12-24 |
| ✨ [Cherry Studio](https://github.com/CherryHQ/cherry-studio) | 支持多家大模型服务的桌面 AI 客户端，可自建知识库与智能体 [官网](https://cherry-ai.com) | `brew install --cask cherry-studio` | TypeScript | AGPL-3.0 | 55k | 2026-12-30 |
| [Jan](https://github.com/janhq/jan) | 本地优先的 AI 助手，可离线运行开源大模型 [官网](https://jan.ai) | `brew install --cask jan` | Rust | Apache-2.0 | 47k | 2026-12-28 |
| [TurboFieldfare](https://github.com/drumih/turbo-fieldfare) | 在 Mac 上本地运行 Gemma 大模型的原生聊天应用，数据不出本机 | — | Swift | Apache-2.0 | 7.5k | 2026-12-27 |

<a id="ai-local-model"></a>

### 本地模型运行

> 在本地一键运行开源大模型

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| ✨ [Ollama](https://github.com/ollama/ollama) | 一条命令在本地运行 Llama、Qwen、Gemma 等开源大模型 [官网](https://ollama.com) | `brew install ollama` | Go | MIT | 192k | 2026-12-30 |

<a id="ai-ai-assist"></a>

### AI 编程辅助

> 编程智能体与 Claude Code 会话分析

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [mu](https://github.com/qybaihe/mu) | 开源编程智能体，提供命令行与桌面端，由小模型裁决决策 | — | TypeScript | MIT | 636 | 2026-12-28 |
| [Claudoscope](https://github.com/cordwainersmith/Claudoscope) | 浏览与分析 Claude Code 会话记录的工具 | `brew install --cask claudoscope` | Swift | MIT | 285 | 2026-12-28 |

<a id="ai-quota"></a>

### AI 用量与额度

> 监控 Claude 等 AI 编程与聊天工具的额度

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Quotio](https://github.com/nguyenphutrong/quotio) | 在菜单栏统一查看和管理多个 AI 账号的用量配额 [官网](https://www.quotio.dev) | — | Rust | MIT | 4.9k | 2026-12-29 |
| [Claude Usage Tracker](https://github.com/hamed-elfayome/Claude-Usage-Tracker) | 菜单栏实时显示 Claude 的用量与限额，快超额时提醒 [官网](https://claudetracker.com) | — | Swift | MIT | 3.9k | 2026-12-20 |
| [Pulse](https://github.com/qunqin24/Pulse) | 实时查看 Claude Code、Codex、Cursor 等 AI 编程工具的剩余额度 | — | Swift | Apache-2.0 | 715 | 2026-12-30 |
| [Usage4Claude](https://github.com/f-is-h/Usage4Claude) | 实时监控 Claude 各时间窗口与套餐的用量额度 | — | Swift | MIT | 427 | 2026-12-17 |

<a id="ai-transcription"></a>

### 会议与语音转录

> 本地会议记录、听写与音视频转录

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [meetily](https://github.com/Zackriya-Solutions/meetily) | 本地优先的 AI 会议记录，录音转写后自动生成摘要 [官网](https://meetily.ai) | `brew install --cask meetily` | Rust | MIT | 34k | 2026-12-25 |
| [Kekoso](https://github.com/andrey-chmerev/kekoso) | Apple Silicon 上的本地听写、通话录音与音视频转录工具，支持说话人识别、按应用定制的 AI 改写与内置 MCP 服务 [官网](https://kekoso.app) | — | Swift | MIT | 3 | 2026-12-22 |

<a id="browser"></a>

## 🌐 浏览器

> 开源浏览器与网页工具

<a id="browser-general"></a>

### 通用浏览器

> 隐私、可定制与极简浏览器

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| ✨ [Zen Browser](https://github.com/zen-browser/desktop) | 基于 Firefox 的高可定制浏览器，主打侧边栏与分屏工作流 [官网](https://zen-browser.app) | `brew install --cask zen` | C++ | MPL-2.0 | 47k | 2026-12-27 |
| [Brave](https://github.com/brave/brave-browser) | 内置广告与追踪拦截的浏览器 [官网](https://brave.com) | `brew install --cask brave-browser` | — | MPL-2.0 | 25k | 2026-12-30 |
| [qutebrowser](https://github.com/qutebrowser/qutebrowser) | 键盘驱动的极简浏览器，借鉴 Vim 操作方式 [官网](https://qutebrowser.org) | `brew install --cask qutebrowser` | Python | GPL-3.0 | 12k | 2026-12-28 |
| [Min](https://github.com/minbrowser/min) | 极简快速的浏览器，专注阅读本身 [官网](https://minbrowser.org) | `brew install --cask min` | JavaScript | Apache-2.0 | 9.3k | 2026-12-13 |
| [Ora](https://github.com/the-ora/browser) | 开源浏览器，带工作区、标签管理与垂直侧边栏 | — | Swift | GPL-3.0 | 2.2k | 2026-12-29 |

<a id="browser-ai-browser"></a>

### AI 浏览器

> 为 AI 智能体打造的内置代理浏览器

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [BrowserOS](https://github.com/browseros-ai/BrowserOS) | 基于 Chromium、为 AI Agent 打造的开源浏览器，内置代理侧边栏操作 | `brew install --cask browseros` | Rust | AGPL-3.0 | 15k | 2026-12-28 |

<a id="browser-router"></a>

### 链接路由

> 按规则把链接分发给不同浏览器

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Finicky](https://github.com/johnste/finicky) | 按规则把不同链接分发给不同浏览器打开 | `brew install --cask finicky` | TypeScript | MIT | 5.4k | 2026-11-23 |

<a id="security"></a>

## 🔒 安全与网络

> 防火墙、远程桌面、网络监控、传输工具

<a id="security-remote"></a>

### 远程桌面与串流

> 自托管远程桌面、内网穿透与游戏串流

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [RustDesk](https://github.com/rustdesk/rustdesk) | 可自建服务器的远程桌面工具，TeamViewer 的开源替代 [官网](https://rustdesk.com) | `brew install --cask rustdesk` | Rust | AGPL-3.0 | 138k | 2026-12-29 |
| [Moonlight](https://github.com/moonlight-stream/moonlight-qt) | 串流播放 NVIDIA GameStream 主机画面的客户端 [官网](https://moonlight-stream.org) | `brew install --cask moonlight` | C++ | GPL-3.0 | 21k | 2026-12-29 |
| [Frpc-Desktop](https://github.com/luckjiawei/frpc-desktop) | FRP 内网穿透的桌面客户端，可视化配置 | — | Rust | MIT | 7.0k | 2026-12-25 |

<a id="security-firewall"></a>

### 防火墙与流量分析

> 应用防火墙、流量监控与抓包分析

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Sniffnet](https://github.com/GyulyVGC/sniffnet) | 图形化的网络流量监控工具，界面直观好看 [官网](https://sniffnet.net) | `brew install sniffnet` | Rust | Apache-2.0 | 44k | 2026-12-29 |
| [LuLu](https://github.com/objective-see/LuLu) | macOS 开源防火墙，拦截并管理应用的外发网络连接 [官网](https://objective-see.org/products/lulu.html) | — | Objective-C | GPL-3.0 | 14k | 2026-12-04 |
| [Wireshark](https://github.com/wireshark/wireshark) | 广泛使用的网络协议分析器，支持实时抓包与深度解析网络流量 | `brew install --cask wireshark-app` | C | GPL-2.0 | 11k | 2026-12-29 |

<a id="security-vpn"></a>

### VPN 与隐私

> OpenVPN 客户端与 MAC 地址随机化

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Tunnelblick](https://github.com/Tunnelblick/Tunnelblick) | OpenVPN 的 macOS 图形客户端 | `brew install --cask tunnelblick` | Objective-C | GPL-2.0 | 3.3k | 2026-12-29 |
| [LinkLiar](https://github.com/halo/LinkLiar) ⏳ | 一键随机化 MAC 地址，保护隐私 [官网](https://halo.github.io/LinkLiar/) | `brew install --cask linkliar` | Swift | MIT | 1.5k | 2025-08-05 |

<a id="security-file-transfer"></a>

### 协议文件传输

> FTP/SFTP/S3/WebDAV 传输客户端

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Cyberduck](https://github.com/iterate-ch/cyberduck) | 支持 FTP、SFTP、S3、WebDAV 等协议的开源传输客户端 [官网](https://cyberduck.io) | `brew install --cask cyberduck` | Java | GPL-3.0 | 5.0k | 2026-12-28 |

<a id="security-malware"></a>

### 系统安全与排查

> 持久化监控、启动项检查与外设防护

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [BlockBlock](https://github.com/objective-see/BlockBlock) | 监控持久化安装位置，阻止恶意软件在后台常驻 [官网](https://objective-see.org/products/blockblock.html) | — | Objective-C | GPL-3.0 | 905 | 2026-09-14 |
| [KnockKnock](https://github.com/objective-see/KnockKnock) | 扫描并列出开机自启动项、插件与持久化组件 [官网](https://objective-see.org/products/knockknock.html) | — | Objective-C | GPL-3.0 | 872 | 2026-09-15 |
| [swiftGuard](https://github.com/Lennolium/swiftGuard) | 监控 USB、蓝牙等外设接入，防止未授权访问的托盘工具 | — | Python | GPL-3.0 | 595 | 2026-12-17 |

<a id="security-encryption"></a>

### 文件加密

> 本地文件与云盘透明加密

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| ✨ [Cryptomator](https://github.com/cryptomator/cryptomator) | 给云盘里的文件做透明加密 [官网](https://cryptomator.org/) | `brew install --cask cryptomator` | Java | GPL-3.0 | 17k | 2026-12-23 |
| [Deadbolt](https://github.com/alichtman/deadbolt) | 开源文件加密工具 | `brew install --cask deadbolt` | TypeScript | MIT | 434 | 2026-12-20 |

<a id="security-auth"></a>

### 密码与认证

> 密码管理器与手机指纹认证

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Rowel](https://github.com/fwdai/rowel) | 本地优先的密码与密钥管理器，加密保险库并支持通行密钥 | `brew install --cask rowel` | Rust | GPL-3.0 | 1.1k | 2026-12-27 |
| [TouchBridge](https://github.com/HMAKT99/UnTouchID) | 用手机指纹代替 Touch ID 完成认证 | — | Swift | MIT | 375 | 2026-12-13 |

<a id="utilities"></a>

## 🧰 实用小工具

> 文件传输、文件管理、格式转换等杂项工具

<a id="utilities-transfer"></a>

### 文件互传

> 局域网、安卓与跨设备文件传输

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| ✨ [LocalSend](https://github.com/localsend/localsend) | 局域网内跨设备互传文件与文本，不走云端、不联网 [官网](https://localsend.org) | `brew install --cask localsend` | Dart | Apache-2.0 | 107k | 2026-12-25 |
| [OpenMTP](https://github.com/ganeshrvel/openmtp) | 在 Mac 与 Android 手机之间互传文件的图形化工具 | `brew install --cask openmtp` | JavaScript | MIT | 8.0k | 2026-09-23 |
| [NearDrop](https://github.com/grishka/NearDrop) | 在 Mac 上接收安卓设备的 Nearby Share / 快速分享文件 | — | Swift | Unlicense | 6.4k | 2026-09-19 |
| [DropPoint](https://github.com/GameGodS3/DropPoint) | 拖拽中转站，让跨窗口拖文件更顺手 | — | JavaScript | GPL-3.0 | 1.1k | 2026-08-04 |
| [SwiftMTP](https://github.com/Neighbor-Z/SwiftMTP) | 开源的 MTP 设备管理工具，在 Mac 与安卓之间传文件 | — | Swift | GPL-2.0 | 499 | 2026-12-29 |

<a id="utilities-sync"></a>

### 同步与备份

> 云盘同步、点对点同步与增量备份

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Syncthing macOS](https://github.com/syncthing/syncthing-macos) | Syncthing 的原生 macOS 菜单栏客户端，多设备间点对点同步文件 | `brew install --cask syncthing-app` | Objective-C | MIT | 4.1k | 2026-12-21 |
| [Vorta](https://github.com/borgbase/vorta) | BorgBackup 的图形化备份客户端，支持定时增量备份与恢复 | `brew install --cask vorta` | Python | GPL-3.0 | 2.6k | 2026-12-29 |
| [GoogleDriveSync](https://github.com/saihgupr/GoogleDriveSync) | 菜单栏里的 Google Drive 同步工具 | — | Swift | MIT | 449 | 2026-12-09 |

<a id="utilities-file-manager"></a>

### 文件与压缩管理

> 文件管理器、重复文件清理与压缩包工具

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [PeaZip](https://github.com/peazip/PeaZip) | 支持 200 多种格式的开源压缩归档工具，支持加密、分卷与校验 | — | Pascal | LGPL-3.0 | 8.4k | 2026-12-23 |
| [dupeGuru](https://github.com/arsenetar/dupeguru) | 扫描并清理重复文件，按内容比对 [官网](https://dupeguru.voltaicideas.net/) | `brew install --cask dupeguru` | Python | GPL-3.0 | 8.0k | 2026-12-30 |
| [HatchZip](https://github.com/xevrion/hatchzip) | 免费的压缩包解压工具，常见格式都能开 [官网](https://hatchzip.dev) | — | Rust | Apache-2.0 | 4.2k | 2026-12-29 |
| [MacPacker](https://github.com/MacPacker/MacPacker) | 不解压也能预览压缩包里的内容 [官网](https://macpacker.app/en) | `brew install --cask macpacker` | Swift | GPL-3.0 | 1.8k | 2026-12-30 |
| [muCommander](https://github.com/mucommander/mucommander) | 双窗格跨平台文件管理器，支持压缩包、FTP 与多种协议 [官网](https://www.mucommander.com) | `brew install --cask mucommander` | Java | GPL-3.0 | 1.3k | 2026-12-29 |

<a id="utilities-android"></a>

### 安卓投屏与控制

> 在 Mac 上显示并控制安卓设备

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [escrcpy](https://github.com/viarotel-org/escrcpy) | 图形化的 scrcpy，在 Mac 上显示并控制安卓设备 [官网](https://viarotel.eu.org/escrcpy/) | — | JavaScript | Apache-2.0 | 13k | 2026-12-28 |

<a id="utilities-translate"></a>

### 翻译与 OCR

> 划词翻译、词典与图片文字识别

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Easydict](https://github.com/tisfeng/Easydict) | 简洁的词典与翻译工具，支持划词、截图 OCR 与多家翻译源 [官网](https://easydict.app) | `brew install --cask easydict` | Swift | GPL-3.0 | 16k | 2026-12-29 |
| [TRex](https://github.com/amebalabs/TRex) | 从图片和视频里把不能复制的文字 OCR 出来 | `brew install --cask trex` | Swift | MIT | 2.0k | 2026-12-20 |
| [MoePeek](https://github.com/cosZone/MoePeek) | 轻量的划词翻译工具，支持 OCR、剪贴板与手动输入 | — | Swift | AGPL-3.0 | 902 | 2026-12-28 |

<a id="utilities-voice"></a>

### 听写与语音转写

> 离线语音听写与语音转文字

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Buzz](https://github.com/chidiwilliams/buzz) | 离线语音转文字与翻译工具，基于 Whisper 模型 [官网](https://buzz.transcribing.app) | `brew install --cask buzz` | Python | MIT | 24k | 2026-12-29 |
| [OpenWhispr](https://github.com/OpenWhispr/openwhispr) | 语音转文字听写，本地模型和云端服务都能接 [官网](https://openwhispr.com) | `brew install --cask openwhispr` | JavaScript | MIT | 14k | 2026-12-30 |
| [FluidVoice](https://github.com/altic-dev/FluidVoice) | 本地离线的语音听写应用，可自定义词汇表 [官网](https://www.fluidvoice.com) | `brew install --cask fluidvoice` | Swift | GPL-3.0 | 14k | 2026-12-30 |
| [VoiceInk](https://github.com/Beingpax/VoiceInk) | 开源的语音听写工具，Superwhisper 的替代品 [官网](https://tryvoiceink.com) | `brew install --cask voiceink` | Swift | GPL-3.0 | 7.5k | 2026-12-23 |
| [OpenTypeless](https://github.com/tover0314-w/opentypeless) | 开源 AI 语音输入，按下快捷键说话即可在任何应用里输入文字 | — | Rust | MIT | 757 | 2026-12-28 |

<a id="utilities-screenshot"></a>

### 截图与录屏

> 截图、标注、长截图与 GIF 录制

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Kap](https://github.com/wulkano/kap) ⏳ | 开源的屏幕录制工具，擅长导出 GIF 与多种视频格式 | `brew install --cask kap` | TypeScript | MIT | 19k | 2024-11-12 |
| [Snapzy](https://github.com/duongductrong/Snapzy) | 原生截图与录屏工具，自带标注和美化 [官网](https://snapzy.app) | `brew install --cask snapzy` | Swift | BSD-3-Clause | 3.8k | 2026-12-30 |
| [Screendrop](https://github.com/fayazara/Screendrop) | 原生截图与录屏工具，一键生成可分享的链接，自带服务可自建，Loom 的替代品 | `brew install --cask screendrop` | Swift | CC0-1.0 | 2.7k | 2026-12-25 |

<a id="utilities-download"></a>

### 下载工具

> 多协议、BT 与多线程断点续传下载

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Gopeed](https://github.com/GopeedLab/gopeed) | 支持 HTTP、BT、磁力链的多协议下载器 [官网](https://gopeed.com) | `brew install gopeed` | Go | GPL-3.0 | 31k | 2026-12-30 |
| [Prism](https://github.com/FortoGraphy/prism-download-manager) | 多线程下载管理器，支持断点续传，最高可拆分 32 个连接加速 | — | Rust | MIT | 7.9k | 2026-12-29 |
| [Harbor](https://github.com/thsnkhn/harbor) | 原生下载管理器，支持直链、磁力与 BT 种子 | — | Swift | GPL-3.0 | 856 | 2026-12-29 |

<a id="utilities-quicklook"></a>

### 快速预览扩展

> Quick Look 的代码、Markdown 与视频预览增强

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Syntax Highlight](https://github.com/sbarex/SourceCodeSyntaxHighlight) | Quick Look 扩展，预览源代码时高亮语法 | `brew install --cask syntax-highlight` | C++ | GPL-3.0 | 4.4k | 2026-12-18 |
| [QLMarkdown](https://github.com/sbarex/QLMarkdown) | Quick Look 扩展，用空格键预览 Markdown 文件 | `brew install --cask qlmarkdown` | C++ | GPL-3.0 | 3.9k | 2026-10-04 |
| [QLVideo](https://github.com/Marginal/QuickLookVideo) | 让 Finder 的快速预览支持更多视频格式 | — | Swift | GPL-2.0 | 3.7k | 2026-12-12 |
| [FluxMarkdown](https://github.com/xykong/flux-markdown) | Quick Look 扩展，支持 Mermaid、KaTeX、GFM 的 Markdown 预览 | — | Swift | GPL-3.0 | 1.4k | 2026-12-21 |

<a id="utilities-input-method"></a>

### 输入法增强

> 按应用切换输入法与离线中英文输入法

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Input Source Pro](https://github.com/runjuu/InputSourcePro) | 按应用自动切换输入法，多语言用户的救星 [官网](https://inputsource.pro) | `brew install --cask input-source-pro` | Swift | GPL-3.0 | 3.8k | 2026-12-30 |
| [知意输入法](https://github.com/dd1000001000/zhiyi_ime_mac) | 开源、离线、懂上文的中英文输入法，按光标前文字推荐候选，支持全拼、双拼、五笔、注音、粤拼与繁体，可导入形码码表，需 macOS 14+ 与 Apple 芯片 [官网](https://dd1000001000.github.io/zhiyi_ime/) | — | C++ | GPL-3.0 | 12 | 2026-12-27 |

<a id="utilities-keys"></a>

### 按键与外设控制

> 按键显示、键盘音效、触控板中键与 Touch Bar 定制

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [KeyCastr](https://github.com/keycastr/keycastr) | 屏幕按键显示工具，录屏或演示时展示键盘操作 | `brew install --cask keycastr` | Objective-C | BSD-3-Clause | 15k | 2026-09-07 |
| [MTMR](https://github.com/Toxblh/MTMR) | 自定义 Touch Bar 的菜单栏应用，可放置状态、快捷操作与脚本 | `brew install --cask mtmr` | Swift | MIT | 4.4k | 2026-12-10 |
| [MiddleClick](https://github.com/artginzburg/MiddleClick) | 用触控板三指轻点模拟鼠标中键，方便滚动点击与关闭标签页 | `brew install --cask middleclick` | Swift | GPL-3.0 | 3.0k | 2026-11-14 |
| [KeyEcho](https://github.com/ZacharyL2/KeyEcho) | 打字时播放机械键盘音效，可自定义键盘音色、音量与按键映射 | `brew install --cask keyecho` | TypeScript | AGPL-3.0 | 892 | 2026-11-21 |

<a id="utilities-boot"></a>

### 启动盘制作

> 制作 macOS 启动盘与刷写系统镜像

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [balenaEtcher](https://github.com/balena-io/etcher) | 把系统镜像安全刷进 SD 卡和 U 盘 [官网](https://etcher.io/) | `brew install --cask etcher` | TypeScript | Apache-2.0 | 35k | 2026-12-29 |
| [macUSB](https://github.com/Kruszoneq/macUSB) | 一键制作 macOS 启动安装盘 | `brew install --cask macusb` | Swift | MIT | 3.6k | 2026-12-28 |

<a id="utilities-desktop"></a>

### 桌面美化

> 视频壁纸与鼠标指针主题

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Phosphene](https://github.com/kageroumado/phosphene) | 用任意视频作为桌面与锁屏壁纸的原生应用，支持多显示器 | `brew install --cask phosphene` | Swift | MIT | 980 | 2026-12-19 |
| [MaCursor](https://github.com/writronic/MaCursor) | 为 macOS 换自定义鼠标指针主题 | — | Swift | GPL-3.0 | 295 | 2026-11-28 |

<a id="utilities-fun"></a>

### 趣味小工具

> 桌面宠物与键盘互动

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [BongoCat](https://github.com/ayangweb/BongoCat) | 跨平台桌面宠物，你敲键盘点鼠标时它会跟着一起动 | — | Rust | Apache-2.0 | 25k | 2026-12-29 |

<a id="utilities-sys-tools"></a>

### 系统小工具

> 防休眠、更新检查、DNS 切换与进程查看

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Sloth](https://github.com/sveinbjornt/Sloth) | 查看某个进程占用了哪些文件和网络连接 | `brew install --cask sloth` | Objective-C | BSD-3-Clause | 9.0k | 2026-12-18 |
| [KeepingYouAwake](https://github.com/newmarcel/KeepingYouAwake) | 菜单栏小工具，防止 Mac 自动休眠 | `brew install --cask keepingyouawake` | Objective-C | MIT | 7.1k | 2026-12-23 |
| [Latest](https://github.com/mangerlahn/Latest) | 检查已安装应用是否有新版本并提示更新 | `brew install --cask latest` | Swift | GPL-3.0 | 4.9k | 2026-12-27 |
| [DNS Easy Switcher](https://github.com/glinford/dns-easy-switcher) ⏳ | 菜单栏里快速切换 DNS 服务商或自定义解析 | — | Swift | MIT | 368 | 2025-11-18 |

<a id="utilities-life"></a>

### 计算与生活

> 计算器、取色器、习惯打卡与提词器

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Numi](https://github.com/nikolaeu/numi) | 支持自然语言输入的桌面计算器，可做单位换算与变量计算 | `brew install --cask numi` | JavaScript | MIT | 6.6k | 2026-12-16 |
| [Textream](https://github.com/f/textream) | macOS 与 iOS 提词器，跟着高亮念稿不卡壳 [官网](https://textream.net) | `brew install --cask textream` | Swift | MIT | 4.6k | 2026-12-28 |
| [Pika](https://github.com/superhighfives/pika) | 原生取色器，菜单栏随取随用 [官网](https://superhighfives.com/pika) | `brew install --cask pika` | Swift | MIT | 2.6k | 2026-12-15 |
| [Table Habit](https://github.com/FriesI23/mhabit) | 习惯打卡应用，支持成长图表与离线同步 | — | Dart | Apache-2.0 | 1.8k | 2026-12-27 |

<a id="design"></a>

## 🎨 设计与图像

> 图像处理、三维建模、截图与标注

<a id="design-modeling"></a>

### 三维建模与雕刻

> 三维建模、参数化设计与数字雕刻

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [FreeCAD](https://github.com/FreeCAD/FreeCAD) | 开源参数化 3D 建模工具 [官网](https://www.freecad.org/) | `brew install --cask freecad` | C++ | LGPL-2.1 | 37k | 2026-12-30 |
| [Blender](https://github.com/blender/blender) | 开源的三维建模、动画与渲染套件，macOS 上有原生版本 [官网](https://www.blender.org) | `brew install --cask blender` | C++ | GPL-3.0 | 25k | 2026-12-30 |
| [SculptForge](https://github.com/islandmed/SculptForge) | 开源数字雕刻应用，风格类似 ZBrush，支持细分曲面与 SubTool | — | C++ | GPL-3.0 | 946 | 2026-12-30 |

<a id="design-painting"></a>

### 绘画与动画

> 数字绘画与手绘动画

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Krita](https://github.com/KDE/krita) | 面向插画与概念设计的开源数字绘画软件 [官网](https://krita.org) | `brew install --cask krita` | C++ | GPL-3.0 | 11k | 2026-12-30 |
| [Pencil2D](https://github.com/pencil2d/pencil) | 轻量的 2D 手绘动画工具 | `brew install --cask pencil` | C++ | GPL-2.0 | 2.0k | 2026-12-28 |

<a id="design-capture"></a>

### 截图与标注

> 截图、标注、OCR 与录屏

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Flameshot](https://github.com/flameshot-org/flameshot) | 功能强大的截图工具，支持标注、模糊与自定义快捷键 [官网](https://flameshot.org) | `brew install --cask flameshot` | C++ | GPL-3.0 | 32k | 2026-12-28 |
| [macshot](https://github.com/sw33tLie/macshot) | 原生截图与录屏工具，支持标注、长截图、OCR 与 GIF | `brew install --cask macshot` | Swift | GPL-3.0 | 4.8k | 2026-12-20 |
| [Capso](https://github.com/lzhgus/Capso) | 开源截图与录屏工具，支持标注、OCR 与摄像头叠加 | `brew install --cask capso` | Swift | MIT | 1.7k | 2026-12-29 |

<a id="design-compress"></a>

### 图片压缩

> PNG/JPEG 无损压缩与批量压缩

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [ImageOptim](https://github.com/ImageOptim/ImageOptim) | 无损压缩 PNG、JPEG、GIF 图片，并可清理元数据 [官网](https://imageoptim.com) | `brew install --cask imageoptim` | HTML | GPL-2.0 | 10k | 2026-07-13 |
| [TinyPNG4Mac](https://github.com/kyleduo/TinyPNG4Mac) | TinyPNG 的原生 Mac 客户端，批量压缩图片 | `brew install --cask tinypng4mac` | Swift | MIT | 4.0k | 2026-12-16 |

<a id="design-image-host"></a>

### 图床上传

> 拖拽上传图片到图床并复制链接

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [PicGo](https://github.com/Molunerfinn/PicGo) | 图床上传工具，拖拽或粘贴即可上传图片并复制链接 [官网](https://picgo.github.io/PicGo-Doc/) | `brew install --cask picgo` | TypeScript | MIT | 28k | 2026-12-26 |
| [uPic](https://github.com/gee1k/uPic) | 原生图床客户端，把图片上传到自己的对象存储或图床 | — | Swift | Apache-2.0 | 3.8k | 2026-12-19 |

<a id="design-photo"></a>

### 照片管理

> 本地图库管理与连拍选片

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Lap](https://github.com/julyx10/lap) | 离线优先的照片管理器，适合整理本地大型图库 | `brew install --cask lap` | Rust | GPL-3.0 | 5.0k | 2026-12-30 |
| [Sift](https://github.com/dashaansinghvi/sift) | 免费的 Mac 选片应用，按拍摄瞬间把连拍照片与视频分组，一个键丢掉整组、一个键只留最佳帧，本地处理、无需账号、不修改原片 [官网](https://dashaansinghvi.github.io/sift/) | — | Swift | MIT | 2 | 2026-12-27 |

<a id="design-image-tools"></a>

### 图像处理与浏览

> AI 放大图片与瀑布流图片浏览

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Upscayl](https://github.com/upscayl/upscayl) | 用 AI 模型离线放大图片，修复模糊与噪点 [官网](https://upscayl.org) | `brew install --cask upscayl` | TypeScript | AGPL-3.0 | 55k | 2026-12-28 |
| [FlowVision](https://github.com/netdcy/FlowVision) | 瀑布流式图片浏览器，浏览大量图片更沉浸 | `brew install --cask flowvision` | Swift | GPL-3.0 | 1.5k | 2026-12-28 |

<a id="design-diagram"></a>

### 图表与流程图

> 流程图、架构图与白板

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| ✨ [draw.io Desktop](https://github.com/jgraph/drawio-desktop) | 流程图、架构图与白板工具的桌面版，文件可离线保存 [官网](https://www.diagrams.net) | `brew install --cask drawio` | JavaScript | GPL-3.0 | 65k | 2026-12-23 |

<a id="design-wallpaper"></a>

### 动态壁纸

> 制作随时间变化的 macOS 动态壁纸

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Equinox](https://github.com/rlxone/Equinox) | 制作 macOS 动态壁纸，让壁纸随时间变化 | `brew install --cask equinox` | Swift | MIT | 2.2k | 2026-09-25 |

<a id="design-metadata"></a>

### 元数据清理

> 批量清除图片元数据保护隐私

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [ExifCleaner](https://github.com/szTheory/exifcleaner) | 批量清除图片元数据，发布前保护隐私 [官网](https://exifcleaner.com) | `brew install --cask exifcleaner` | TypeScript | MIT | 3.0k | 2026-12-21 |

<a id="games"></a>

## 🎮 游戏

> 在 Mac 上玩游戏、运行其他平台游戏与模拟器的开源工具

<a id="games-emulator"></a>

### 模拟器与兼容层

> 在 Mac 上运行 iOS、PS4 与 Windows 游戏

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [shadPS4](https://github.com/shadps4-emu/shadPS4) | 用 C++ 编写的 PlayStation 4 模拟器，可在 macOS 上运行 PS4 游戏（需自备固件与游戏） | — | C++ | GPL-2.0 | 35k | 2026-12-29 |
| ✨ [PlayCover](https://github.com/PlayCover/PlayCover) | 在 Apple Silicon Mac 上运行 iOS 应用与游戏，支持键鼠和手柄 [官网](https://playcover.io) | — | Swift | GPL-3.0 | 12k | 2026-10-22 |
| [Whisky](https://github.com/frankea/Whisky) | 在 macOS 上运行 Windows 应用与游戏的 Wine 图形前端 | `brew install --cask whisky` | Swift | GPL-3.0 | 1.3k | 2026-12-30 |

<a id="games-strategy"></a>

### 策略与模拟经营

> 即时战略、战棋与模拟经营游戏

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [OpenRCT2](https://github.com/OpenRCT2/OpenRCT2) | 过山车大亨 2 的开源重制版，支持联机 | `brew install --cask openrct2` | C++ | GPL-3.0 | 17k | 2026-12-29 |
| [Battle for Wesnoth](https://github.com/wesnoth/wesnoth) | 回合制战棋策略游戏，单机与联机都有 [官网](https://www.wesnoth.org/) | — | C++ | GPL-2.0 | 7.1k | 2026-12-29 |
| [Widelands](https://github.com/widelands/widelands) | 开源即时战略游戏，采资源、建城镇、打部落 [官网](https://www.widelands.org) | `brew install widelands` | C++ | GPL-2.0 | 3.2k | 2026-12-30 |

<a id="games-board"></a>

### 棋牌对弈

> 围棋棋盘与 SGF 棋谱编辑

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Sabaki](https://github.com/SabakiHQ/Sabaki) | 优雅的围棋棋盘与 SGF 棋谱编辑器 [官网](https://sabaki.yichuanshen.de/) | `brew install --cask sabaki` | JavaScript | MIT | 2.8k | 2026-12-29 |

## 📊 统计

| 指标 | 数值 |
| --- | --- |
| 收录应用 | 319 |
| 分类 | 12 |
| 二级分类 | 97 |
| 编辑精选 | 18 |
| 可通过 Homebrew 安装 | 222 |
| Star 总数 | 4,627,970 |
| 原生语言（Swift / ObjC / C / C++）实现 | 189 |
| 超过一年未提交 | 9 |
| 元数据同步时间 | 2026-12-30 |

## 🤝 贡献

1. **提 Issue**：用「提交应用」模板填写仓库地址和简介。
2. **提 PR**：在 `data/apps.json` 末尾追加一条记录，运行 `npm run build` 后提交。
3. 详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## ⚙️ 工作方式

```bash
npm run validate   # 校验数据格式与重复项
npm run sync       # 从 GitHub 同步 star / 许可证 / 语言 / 最近提交（需要 GITHUB_TOKEN）
npm run build      # 生成 README.md 与 site/index.html
```

- `data/apps.json`：人工维护的应用清单（名称、仓库、分类与二级分类、中文简介、是否精选）
- `data/categories.json`：分类与二级分类定义（名称、图标、简介）
- `data/meta.json`：脚本自动同步的 GitHub 元数据
- `.github/workflows`：PR 自动校验、每日同步元数据并重新生成页面、发布 GitHub Pages

## 📄 许可

本仓库的代码以 [MIT](LICENSE) 发布；所收录应用的版权归各自项目所有，许可证以对应仓库为准。

---

<!-- 下面是自动生成内容的结尾，请勿手工修改以下标记之外的部分 -->
<sub>维护者 [www.macappbox.com](https://www.macappbox.com) · 数据同步于 2026-12-30 · 由 [scripts/build.mjs](scripts/build.mjs) 生成</sub>
