# 贡献指南

感谢参与 OpenApps！本项目采用「数据驱动」的方式维护：**只改 `data/apps.json`，其余文件全部由脚本生成。**

## 收录标准

1. 源码公开在 GitHub，且带有可识别的开源许可证（MIT / GPL / Apache-2.0 / MPL 等）。
2. 提供 macOS 可用的形态：原生应用、跨平台桌面应用，或带 GUI 的工具。
3. 仍在维护：近一年内有过提交。超过一年没有提交的项目会被标注 ⏳，已归档的项目标注 ⚠️ 并逐步移出。
4. 不收录：仅命令行工具（无 GUI）、仅 iOS 应用、闭源或「源码可见但无开源许可」的项目、破解/绕过类工具。

## 两种提交方式

### 方式一：提 Issue（推荐，省事）

打开 [提交应用](https://github.com/macappbox/openapps/issues/new?template=submit-app.yml) 模板，填仓库地址、名称、分类、简介即可，维护者会代为添加。

### 方式二：提 Pull Request

```bash
git clone https://github.com/macappbox/openapps.git
cd openapps
# 在 data/apps.json 末尾追加一条记录
npm run validate   # 校验格式、重复项、分类是否存在
npm run build      # 重新生成 README.md 与 site/index.html
```

提交 PR 时请**只包含 `data/apps.json`（以及必要的 `data/categories.json`）的改动**，不要手改生成文件。

> `npm run sync` 会从 GitHub 拉取 star、许可证、语言、最近提交等元数据，需要 `GITHUB_TOKEN` 环境变量。日常 PR 不需要跑，CI 每天会自动同步。

## 字段说明

`data/apps.json` 是一个数组，每条记录的字段如下：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `name` | ✅ | 应用名称，与项目官方名称保持一致 |
| `repo` | ✅ | GitHub 仓库，`owner/name` 形式 |
| `category` | ✅ | 一级分类 id，必须在 `data/categories.json` 中已定义 |
| `subcategory` | ✅ | 二级分类 id，必须是对应一级分类 `children` 中定义的 id |
| `description` | ✅ | 一句话中文简介，说明它解决什么问题（≤ 200 字符） |
| `license` | 选填 | 仅当 GitHub 无法自动识别许可证时才手填，例如 `AGPL-3.0` |
| `tags` | 选填 | 标签数组，最多 6 个，用于站内搜索 |
| `homepage` | 选填 | 官网或下载页，必须是 https |
| `cask` | 选填 | Homebrew cask 名称，用于生成 `brew install --cask xxx` |
| `formula` | 选填 | Homebrew formula 名称，用于生成 `brew install xxx` |
| `featured` | 选填 | 设为 `true` 表示「编辑精选」，会出现在网页首页精选区和 README 精选表中，仅维护者挑选 |

> `cask` 与 `formula` 最多填一个，名称必须是 Homebrew 里真实存在的 token（可在 <https://formulae.brew.sh> 查询）。没有 Homebrew 包就都不填。

示例：

```json
{
  "name": "Rectangle",
  "repo": "rxhanson/Rectangle",
  "category": "productivity",
  "subcategory": "window",
  "description": "用快捷键和屏幕边缘吸附来移动、缩放窗口，Spectacle 的现代替代品",
  "tags": ["窗口管理", "快捷键"],
  "homepage": "https://rectangleapp.com",
  "cask": "rectangle"
}
```

## 新增分类

如果现有分类或二级分类不合适，可以在 `data/categories.json` 中追加。每个一级分类都必须包含至少一个二级分类（`children` 不能为空）：

```json
{
  "id": "games",
  "name": "游戏",
  "icon": "🎮",
  "description": "在 Mac 上玩游戏、运行其他平台游戏与模拟器的开源工具",
  "children": [
    { "id": "emulator", "name": "模拟器与兼容层", "description": "在 Mac 上运行 iOS、PS4 与 Windows 游戏" },
    { "id": "board", "name": "棋牌对弈", "description": "围棋棋盘与 SGF 棋谱编辑" }
  ]
}
```

注意：

- 一级分类 `id` 与二级分类 `id` 都要求全局唯一（二级分类 id 在全站范围内不能重复，例如不要在两个分类下都用 `tools`）。
- 校验脚本要求每个一级分类、每个二级分类下都至少有一个应用，否则会报错。

## 目录结构

```
data/apps.json        人工维护：应用清单
data/categories.json  人工维护：一级分类与二级分类定义
data/meta.json        自动生成：GitHub 元数据（star / 许可证 / 语言 / 最近提交 / Release）
scripts/validate.mjs  数据校验
scripts/sync-meta.mjs 同步 GitHub 元数据
scripts/build.mjs     生成 README.md 与 site/index.html
site/index.html       自动生成：静态网页（GitHub Pages）
```

## 自动化

- **CI**：每个 PR 校验数据格式，并检查 README 与站点是否与数据一致。
- **同步**：每天同步一次 GitHub 元数据并自动提交。
- **Pages**：`site/` 目录变更后自动发布到 <https://macappbox.github.io/openapps/>。
