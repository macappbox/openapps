# 🍎 OpenApps · macOS 开源应用收集

> 收录真正开源、装在 macOS 上就能用的应用。所有数据维护在 [`data/apps.json`](data/apps.json)，本 README 与网页均由脚本生成。

[![收录应用](https://img.shields.io/badge/收录-62%20个应用-2ea44f?style=flat-square)](data/apps.json)
[![分类](https://img.shields.io/badge/分类-11-0969da?style=flat-square)](data/categories.json)
[![Star 总数](https://img.shields.io/badge/Star%20总数-2.2M-d29922?style=flat-square)](#-统计)
[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

**在线浏览**：<https://macappbox.github.io/openapps/>　|　**提交应用**：[Issue 投稿](https://github.com/macappbox/openapps/issues/new?template=submit-app.yml) / [Pull Request](CONTRIBUTING.md)

## 收录标准

- 源码公开在 GitHub，且带有可识别的开源许可证
- 提供 macOS 可用的形态（原生应用、跨平台桌面应用或带 GUI 的工具）
- 不收录纯命令行工具、闭源或「源码可见但无开源许可」的项目
- 已归档的项目会标注 ⚠️ 并逐步移出；超过一年没有提交的项目标注 ⏳

> 图例：⚠️ 已归档　⏳ 超过一年未提交　⭐ Star 数为 GitHub 实时数据，每日同步

## 目录

- [⚡ 效率工具](#productivity) · 8
- [🖥️ 系统与硬件](#system) · 7
- [🛠️ 开发者工具](#developer) · 10
- [🎬 影音播放与处理](#media) · 9
- [📚 笔记与阅读](#notes) · 6
- [💬 通讯与邮件](#communication) · 4
- [🤖 AI 客户端](#ai) · 4
- [🌐 浏览器](#browser) · 2
- [🔒 安全与网络](#security) · 6
- [🧰 实用小工具](#utilities) · 3
- [🎨 设计与图像](#design) · 3

<a id="productivity"></a>

## ⚡ 效率工具

> 窗口管理、剪贴板、启动器、菜单栏等提升日常效率的工具

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Rectangle](https://github.com/rxhanson/Rectangle) | 用快捷键和屏幕边缘吸附来移动、缩放窗口，Spectacle 的现代替代品 [官网](https://rectangleapp.com) | `brew install --cask rectangle` | Swift | MIT | 30k | 2026-12-07 |
| [Ice](https://github.com/jordanbaird/Ice) | 强大的菜单栏管理器，可隐藏、折叠分组菜单栏图标 | `brew install --cask jordanbaird-ice` | Swift | GPL-3.0 | 30k | 2026-10-06 |
| [AeroSpace](https://github.com/nikitabobko/AeroSpace) | 面向开发者的平铺式窗口管理器，配置即代码，键盘优先 | — | Swift | MIT | 24k | 2026-12-08 |
| [Maccy](https://github.com/p0deje/Maccy) | 轻量的剪贴板历史管理器，原生 Swift 实现，支持搜索 | `brew install --cask maccy` | Swift | MIT | 23k | 2026-12-06 |
| [AltTab](https://github.com/lwouis/alt-tab-macos) | 把 Windows 上的 Alt+Tab 窗口切换体验带到 macOS，带缩略图预览 | `brew install --cask alt-tab` | Swift | GPL-3.0 | 17k | 2026-12-03 |
| [Espanso](https://github.com/espanso/espanso) | 跨平台的文本扩展工具，输入缩写自动展开为完整文本或脚本结果 | `brew install --cask espanso` | Rust | GPL-3.0 | 15k | 2026-12-06 |
| [SwiftBar](https://github.com/swiftbar/SwiftBar) | 用任意脚本（Shell、Python、JS 等）自定义 macOS 菜单栏内容 | `brew install --cask swiftbar` | Swift | MIT | 4.9k | 2026-11-08 |
| [Sol](https://github.com/ospfranco/sol) | macOS 上的启动器与命令面板，快速搜索应用、文件与执行命令 [官网](https://solapp.io) | — | TypeScript | MIT | 3.2k | 2026-12-01 |

<a id="system"></a>

## 🖥️ 系统与硬件

> 系统监控、显示器、鼠标触控板、清理与维护

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Mole](https://github.com/tw93/Mole) | 开源的 Mac 清理与优化工具，提供命令行与原生应用两种形态 [官网](https://mole.fit) | `brew install mole` | Shell | GPL-3.0 | 78k | 2026-12-09 |
| [Stats](https://github.com/exelban/stats) | 菜单栏里的 macOS 系统监控：CPU、内存、磁盘、网络、温度、风扇 | `brew install --cask stats` | Swift | MIT | 44k | 2026-12-08 |
| [MonitorControl](https://github.com/MonitorControl/MonitorControl) | 用键盘快捷键或 Apple 键盘调节外接显示器的亮度与音量 | `brew install --cask monitorcontrol` | Swift | MIT | 35k | 2026-10-14 |
| [OpenCore Legacy Patcher](https://github.com/dortania/OpenCore-Legacy-Patcher) | 让官方已放弃的老款 Mac 升级到新版 macOS [官网](https://dortania.github.io/OpenCore-Legacy-Patcher/) | — | Python | BSD-4-Clause | 19k | 2026-11-29 |
| [eul](https://github.com/gao-sun/eul) ⏳ | 界面清爽的菜单栏系统监控工具，SwiftUI 编写 | `brew install --cask eul` | Swift | MIT | 10.0k | 2024-05-25 |
| [LinearMouse](https://github.com/linearmouse/linearmouse) | 精细调节鼠标与触控板的指针速度、加速曲线和滚动方向 | `brew install --cask linearmouse` | Swift | MIT | 7.3k | 2026-12-01 |
| [Scroll Reverser](https://github.com/pilotmoon/Scroll-Reverser) | 按设备分别设置滚动方向，让鼠标滚轮与触控板互不干扰 | `brew install --cask scroll-reverser` | Objective-C | Apache-2.0 | 3.7k | 2026-11-04 |

<a id="developer"></a>

## 🛠️ 开发者工具

> 终端、编辑器、数据库客户端、调试与构建工具

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Zed](https://github.com/zed-industries/zed) | Rust 编写的高性能多人协作代码编辑器，内置 AI 辅助 [官网](https://zed.dev) | `brew install --cask zed` | Rust | GPL-3.0 / Apache-2.0 | 97k | 2026-12-08 |
| [Alacritty](https://github.com/alacritty/alacritty) | 基于 OpenGL 的高性能跨平台终端模拟器 | `brew install --cask alacritty` | Rust | Apache-2.0 | 67k | 2026-12-06 |
| [Ghostty](https://github.com/ghostty-org/ghostty) | 由 Zig 编写的快速、原生、跨平台终端模拟器，原生支持 macOS [官网](https://ghostty.org) | `brew install --cask ghostty` | Zig | MIT | 65k | 2026-12-08 |
| [Pake](https://github.com/tw93/Pake) | 一条命令把任意网页打包成轻量的桌面应用，体积远小于 Electron | `brew install pake` | Rust | GPL-3.0 | 64k | 2026-12-07 |
| [Yazi](https://github.com/sxyazi/yazi) | Rust 编写的极速终端文件管理器，异步 I/O、预览能力丰富 | `brew install yazi` | Rust | MIT | 44k | 2026-12-08 |
| [kitty](https://github.com/kovidgoyal/kitty) | 基于 GPU 加速的终端模拟器，支持图片显示、连字与分屏布局 [官网](https://sw.kovidgoyal.net/kitty/) | `brew install --cask kitty` | Python | GPL-3.0 | 36k | 2026-12-08 |
| [WezTerm](https://github.com/wezterm/wezterm) | Rust 编写的跨平台终端与多路复用器，配置能力极强 | `brew install --cask wezterm` | Rust | MIT | 30k | 2026-12-09 |
| [CodeEdit](https://github.com/CodeEditApp/CodeEdit) | 原生 macOS 代码编辑器，目标是替代臃肿的 Electron 编辑器 | `brew install --cask codeedit` | Swift | MIT | 23k | 2026-10-17 |
| [iTerm2](https://github.com/gnachman/iTerm2) | macOS 上功能最全面的终端模拟器，支持分屏、搜索、SSH 集成 [官网](https://iterm2.com) | `brew install --cask iterm2` | Swift | GPL-2.0 | 18k | 2026-12-09 |
| [Sequel Ace](https://github.com/Sequel-Ace/Sequel-Ace) | 原生 macOS 的 MySQL / MariaDB 数据库客户端 | `brew install --cask sequel-ace` | Objective-C | MIT | 7.6k | 2026-12-07 |

<a id="media"></a>

## 🎬 影音播放与处理

> 播放器、录屏、转码、音频编辑

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [OBS Studio](https://github.com/obsproject/obs-studio) | 录屏与直播推流的事实标准，支持多场景与丰富插件 [官网](https://obsproject.com) | `brew install --cask obs` | C | GPL-2.0 | 81k | 2026-12-04 |
| [Spotube](https://github.com/team-spotube/spotube) | 开源的 Spotify 客户端，无需账号即可播放，跨平台 | — | Kotlin | AGPL-3.0 | 51k | 2026-12-08 |
| [IINA](https://github.com/iina/iina) | 为 macOS 打造的现代视频播放器，基于 mpv，界面原生 [官网](https://iina.io) | `brew install --cask iina` | Swift | GPL-3.0 | 47k | 2026-12-08 |
| [LosslessCut](https://github.com/mifi/lossless-cut) | 不重新编码即可无损剪切、合并音视频文件 | `brew install --cask losslesscut` | TypeScript | GPL-2.0 | 47k | 2026-12-07 |
| [Kazumi](https://github.com/Predidit/Kazumi) | 基于自定义规则的番剧采集与在线观看应用，支持弹幕 | — | Dart | GPL-3.0 | 46k | 2026-12-07 |
| [HandBrake](https://github.com/HandBrake/HandBrake) | 图形化的视频转码工具，适合批量压缩与格式转换 [官网](https://handbrake.fr) | `brew install --cask handbrake-app` | C | GPL-2.0 | 25k | 2026-12-08 |
| [VLC](https://github.com/videolan/vlc) | 老牌开源跨平台多媒体播放器，几乎支持所有格式 [官网](https://www.videolan.org/vlc/) | `brew install --cask vlc` | C | GPL-2.0 | 21k | 2026-12-08 |
| [Audacity](https://github.com/audacity/audacity) | 多轨音频编辑与录音软件，适合播客与简单剪辑 [官网](https://www.audacityteam.org) | `brew install --cask audacity` | C++ | GPL-3.0 | 19k | 2026-12-08 |
| [QuickRecorder](https://github.com/lihaoyun6/QuickRecorder) ⏳ | 轻量的 macOS 录屏工具，支持窗口录制、音频采集与高帧率 | — | Swift | AGPL-3.0 | 8.9k | 2025-06-11 |

<a id="notes"></a>

## 📚 笔记与阅读

> Markdown 编辑器、知识库、RSS 阅读器、电子书

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [MarkText](https://github.com/marktext/marktext) | 简洁优雅的实时预览 Markdown 编辑器 [官网](https://marktext.app) | `brew install --cask mark-text` | TypeScript | MIT | 65k | 2026-12-08 |
| [Joplin](https://github.com/laurent22/joplin) | 端到端加密的笔记与待办应用，支持自建同步服务 [官网](https://joplinapp.org) | `brew install --cask joplin` | TypeScript | AGPL-3.0 | 58k | 2026-12-08 |
| [Logseq](https://github.com/logseq/logseq) | 面向知识管理的双链大纲笔记工具，支持本地 Markdown 文件 [官网](https://logseq.com) | `brew install --cask logseq` | Clojure | AGPL-3.0 | 46k | 2026-12-09 |
| [calibre](https://github.com/kovidgoyal/calibre) | 电子书管理与格式转换工具，支持书库同步到设备 [官网](https://calibre-ebook.com) | `brew install --cask calibre` | Python | GPL-3.0 | 27k | 2026-12-08 |
| [Zotero](https://github.com/zotero/zotero) | 文献管理与引文工具，学术写作必备 [官网](https://www.zotero.org) | `brew install --cask zotero` | JavaScript | AGPL-3.0 | 16k | 2026-12-08 |
| [NetNewsWire](https://github.com/Ranchero-Software/NetNewsWire) | 原生 macOS RSS 阅读器，支持 iCloud 同步 [官网](https://netnewswire.com) | `brew install --cask netnewswire` | Swift | MIT | 11k | 2026-12-09 |

<a id="communication"></a>

## 💬 通讯与邮件

> 即时通讯、邮件客户端、团队协作

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Mailspring](https://github.com/Foundry376/Mailspring) | 界面现代的开源邮件客户端，支持统一收件箱与邮件追踪 [官网](https://getmailspring.com) | `brew install --cask mailspring` | TypeScript | GPL-3.0 | 18k | 2026-12-08 |
| [Signal Desktop](https://github.com/signalapp/Signal-Desktop) | 端到端加密通讯应用 Signal 的桌面客户端 [官网](https://signal.org) | `brew install --cask signal` | TypeScript | AGPL-3.0 | 17k | 2026-12-03 |
| [Element](https://github.com/element-hq/element-web) | Matrix 去中心化通讯协议的官方客户端，桌面端与网页端共用同一仓库 [官网](https://element.io) | `brew install --cask element` | TypeScript | AGPL-3.0 | 14k | 2026-12-09 |
| [Thunderbird](https://github.com/thunderbird/thunderbird-desktop) | Mozilla 出品的开源邮件客户端，支持多账户、日历与扩展 [官网](https://www.thunderbird.net) | `brew install --cask thunderbird` | JavaScript | MPL-2.0 | 277 | 2026-12-09 |

<a id="ai"></a>

## 🤖 AI 客户端

> 本地大模型、AI 聊天与智能体客户端

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Ollama](https://github.com/ollama/ollama) | 一条命令在本地运行 Llama、Qwen、Gemma 等开源大模型 [官网](https://ollama.com) | `brew install ollama` | Go | MIT | 190k | 2026-12-09 |
| [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) | 把私有文档接入大模型的本地知识库应用，支持多种向量库与模型 [官网](https://anythingllm.com) | `brew install --cask anythingllm` | JavaScript | MIT | 69k | 2026-12-09 |
| [Cherry Studio](https://github.com/CherryHQ/cherry-studio) | 支持多家大模型服务的桌面 AI 客户端，可自建知识库与智能体 [官网](https://cherry-ai.com) | `brew install --cask cherry-studio` | TypeScript | AGPL-3.0 | 54k | 2026-12-09 |
| [Jan](https://github.com/janhq/jan) | 本地优先的 AI 助手，可离线运行开源大模型 [官网](https://jan.ai) | `brew install --cask jan` | Rust | Apache-2.0 | 47k | 2026-11-23 |

<a id="browser"></a>

## 🌐 浏览器

> 开源浏览器与网页工具

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Zen Browser](https://github.com/zen-browser/desktop) | 基于 Firefox 的高可定制浏览器，主打侧边栏与分屏工作流 [官网](https://zen-browser.app) | `brew install --cask zen` | C++ | MPL-2.0 | 46k | 2026-12-09 |
| [qutebrowser](https://github.com/qutebrowser/qutebrowser) | 键盘驱动的极简浏览器，借鉴 Vim 操作方式 [官网](https://qutebrowser.org) | `brew install --cask qutebrowser` | Python | GPL-3.0 | 12k | 2026-12-07 |

<a id="security"></a>

## 🔒 安全与网络

> 防火墙、远程桌面、网络监控、传输工具

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [RustDesk](https://github.com/rustdesk/rustdesk) | 可自建服务器的远程桌面工具，TeamViewer 的开源替代 [官网](https://rustdesk.com) | `brew install --cask rustdesk` | Rust | AGPL-3.0 | 134k | 2026-12-09 |
| [Sniffnet](https://github.com/GyulyVGC/sniffnet) | 图形化的网络流量监控工具，界面直观好看 [官网](https://sniffnet.net) | `brew install sniffnet` | Rust | Apache-2.0 | 44k | 2026-12-05 |
| [LuLu](https://github.com/objective-see/LuLu) | macOS 开源防火墙，拦截并管理应用的外发网络连接 [官网](https://objective-see.org/products/lulu.html) | — | Objective-C | GPL-3.0 | 14k | 2026-12-04 |
| [Cyberduck](https://github.com/iterate-ch/cyberduck) | 支持 FTP、SFTP、S3、WebDAV 等协议的开源传输客户端 [官网](https://cyberduck.io) | `brew install --cask cyberduck` | Java | GPL-3.0 | 5.0k | 2026-12-08 |
| [BlockBlock](https://github.com/objective-see/BlockBlock) | 监控持久化安装位置，阻止恶意软件在后台常驻 [官网](https://objective-see.org/products/blockblock.html) | — | Objective-C | GPL-3.0 | 892 | 2026-09-14 |
| [KnockKnock](https://github.com/objective-see/KnockKnock) | 扫描并列出开机自启动项、插件与持久化组件 [官网](https://objective-see.org/products/knockknock.html) | — | Objective-C | GPL-3.0 | 851 | 2026-09-15 |

<a id="utilities"></a>

## 🧰 实用小工具

> 文件传输、文件管理、格式转换等杂项工具

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [LocalSend](https://github.com/localsend/localsend) | 局域网内跨设备互传文件与文本，不走云端、不联网 [官网](https://localsend.org) | `brew install --cask localsend` | Dart | Apache-2.0 | 103k | 2026-12-05 |
| [Kap](https://github.com/wulkano/kap) ⏳ | 开源的屏幕录制工具，擅长导出 GIF 与多种视频格式 | `brew install --cask kap` | TypeScript | MIT | 19k | 2024-11-12 |
| [muCommander](https://github.com/mucommander/mucommander) | 双窗格跨平台文件管理器，支持压缩包、FTP 与多种协议 [官网](https://www.mucommander.com) | `brew install --cask mucommander` | Java | GPL-3.0 | 1.3k | 2026-12-08 |

<a id="design"></a>

## 🎨 设计与图像

> 图像处理、三维建模、截图与标注

| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |
| --- | --- | --- | --- | --- | --- | --- |
| [Blender](https://github.com/blender/blender) | 开源的三维建模、动画与渲染套件，macOS 上有原生版本 [官网](https://www.blender.org) | `brew install --cask blender` | C++ | GPL-3.0 | 23k | 2026-12-09 |
| [Krita](https://github.com/KDE/krita) | 面向插画与概念设计的开源数字绘画软件 [官网](https://krita.org) | `brew install --cask krita` | C++ | GPL-3.0 | 11k | 2026-12-09 |
| [ImageOptim](https://github.com/ImageOptim/ImageOptim) | 无损压缩 PNG、JPEG、GIF 图片，并可清理元数据 [官网](https://imageoptim.com) | `brew install --cask imageoptim` | HTML | GPL-2.0 | 10k | 2026-07-13 |

## 📊 统计

| 指标 | 数值 |
| --- | --- |
| 收录应用 | 62 |
| 分类 | 11 |
| Star 总数 | 2,195,584 |
| 原生语言（Swift / ObjC / C / C++）实现 | 27 |
| 超过一年未提交 | 3 |
| 元数据同步时间 | 2026-12-09 |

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

- `data/apps.json`：人工维护的应用清单（名称、仓库、分类、中文简介）
- `data/meta.json`：脚本自动同步的 GitHub 元数据
- `.github/workflows`：PR 自动校验、每日同步元数据并重新生成页面、发布 GitHub Pages

## 📄 许可

本仓库的代码以 [MIT](LICENSE) 发布；所收录应用的版权归各自项目所有，许可证以对应仓库为准。

---

<!-- 下面是自动生成内容的结尾，请勿手工修改以下标记之外的部分 -->
<sub>数据同步于 2026-12-09 · 由 [scripts/build.mjs](scripts/build.mjs) 生成</sub>
