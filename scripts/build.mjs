#!/usr/bin/env node
/**
 * 由 data/apps.json + data/meta.json 生成 README.md 与 site/index.html。
 *
 *   node scripts/build.mjs           # 生成
 *   node scripts/build.mjs --check   # 只检查产物是否最新（CI 用），不一致时退出码 1
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { ROOT, loadData, mergeApps, formatStars, escapeMd, repoUrl, installCommand } from './lib.mjs';

const CHECK_ONLY = process.argv.includes('--check');

const { categories, apps: rawApps, meta, generatedAt, errors } = await loadData();
if (errors.length) {
  console.error('数据校验失败：\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

const apps = mergeApps(rawApps, meta).sort((a, b) => (b.stars ?? 0) - (a.stars ?? 0));
const grouped = categories.map((c) => ({
  ...c,
  apps: apps.filter((a) => a.category === c.id),
}));

const totalStars = apps.reduce((sum, a) => sum + (a.stars ?? 0), 0);
const nativeCount = apps.filter((a) => ['Swift', 'Objective-C', 'C', 'C++'].includes(a.language)).length;
const staleCount = apps.filter((a) => a.stale).length;
const syncDate = generatedAt ? generatedAt.slice(0, 10) : '未知';

function dateOnly(iso) {
  return iso ? iso.slice(0, 10) : '—';
}

function licenseLabel(app) {
  if (!app.license) return '—';
  return app.license;
}

/* ------------------------------- README ------------------------------- */

function buildReadme() {
  const toc = grouped
    .map((g) => `- [${g.icon} ${g.name}](#${g.id}) · ${g.apps.length}`)
    .join('\n');

  const sections = grouped
    .map((g) => {
      const rows = g.apps
        .map((app) => {
          const name = `[${escapeMd(app.name)}](${repoUrl(app.repo)})${app.archived ? ' ⚠️' : app.stale ? ' ⏳' : ''}`;
          const desc = escapeMd(app.description) + (app.homepage ? ` [官网](${app.homepage})` : '');
          const install = installCommand(app);
          return `| ${name} | ${desc} | ${install ? `\`${install}\`` : '—'} | ${app.language ?? '—'} | ${licenseLabel(app)} | ${formatStars(app.stars)} | ${dateOnly(app.pushedAt)} |`;
        })
        .join('\n');
      return [
        `<a id="${g.id}"></a>`,
        '',
        `## ${g.icon} ${g.name}`,
        '',
        `> ${g.description}`,
        '',
        '| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |',
        '| --- | --- | --- | --- | --- | --- | --- |',
        rows,
        '',
      ].join('\n');
    })
    .join('\n');

  return `# 🍎 OpenApps · macOS 开源应用收集

> 收录真正开源、装在 macOS 上就能用的应用。所有数据维护在 [\`data/apps.json\`](data/apps.json)，本 README 与网页均由脚本生成。

[![收录应用](https://img.shields.io/badge/收录-${apps.length}%20个应用-2ea44f?style=flat-square)](data/apps.json)
[![分类](https://img.shields.io/badge/分类-${categories.length}-0969da?style=flat-square)](data/categories.json)
[![Star 总数](https://img.shields.io/badge/Star%20总数-${formatStars(totalStars)}-d29922?style=flat-square)](#-统计)
[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

**在线浏览**：<https://macappbox.github.io/openapps/>　|　**提交应用**：[Issue 投稿](https://github.com/macappbox/openapps/issues/new?template=submit-app.yml) / [Pull Request](CONTRIBUTING.md)　|　**维护者**：[www.macappbox.com](https://www.macappbox.com)

## 收录标准

- 源码公开在 GitHub，且带有可识别的开源许可证
- 提供 macOS 可用的形态（原生应用、跨平台桌面应用或带 GUI 的工具）
- 不收录纯命令行工具、闭源或「源码可见但无开源许可」的项目
- 已归档的项目会标注 ⚠️ 并逐步移出；超过一年没有提交的项目标注 ⏳

> 图例：⚠️ 已归档　⏳ 超过一年未提交　⭐ Star 数为 GitHub 实时数据，每日同步

## 目录

${toc}

${sections}
## 📊 统计

| 指标 | 数值 |
| --- | --- |
| 收录应用 | ${apps.length} |
| 分类 | ${categories.length} |
| Star 总数 | ${totalStars.toLocaleString('en-US')} |
| 原生语言（Swift / ObjC / C / C++）实现 | ${nativeCount} |
| 超过一年未提交 | ${staleCount} |
| 元数据同步时间 | ${syncDate} |

## 🤝 贡献

1. **提 Issue**：用「提交应用」模板填写仓库地址和简介。
2. **提 PR**：在 \`data/apps.json\` 末尾追加一条记录，运行 \`npm run build\` 后提交。
3. 详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## ⚙️ 工作方式

\`\`\`bash
npm run validate   # 校验数据格式与重复项
npm run sync       # 从 GitHub 同步 star / 许可证 / 语言 / 最近提交（需要 GITHUB_TOKEN）
npm run build      # 生成 README.md 与 site/index.html
\`\`\`

- \`data/apps.json\`：人工维护的应用清单（名称、仓库、分类、中文简介）
- \`data/meta.json\`：脚本自动同步的 GitHub 元数据
- \`.github/workflows\`：PR 自动校验、每日同步元数据并重新生成页面、发布 GitHub Pages

## 📄 许可

本仓库的代码以 [MIT](LICENSE) 发布；所收录应用的版权归各自项目所有，许可证以对应仓库为准。

---

<!-- 下面是自动生成内容的结尾，请勿手工修改以下标记之外的部分 -->
<sub>维护者 [www.macappbox.com](https://www.macappbox.com) · 数据同步于 ${syncDate} · 由 [scripts/build.mjs](scripts/build.mjs) 生成</sub>
`;
}

/* -------------------------------- 站点 -------------------------------- */

function buildSite() {
  const payload = {
    generatedAt: syncDate,
    total: apps.length,
    totalStars,
    categories: grouped.map((g) => ({ id: g.id, name: g.name, icon: g.icon, description: g.description, count: g.apps.length })),
    apps: apps.map((a) => ({
      name: a.name,
      repo: a.repo,
      url: repoUrl(a.repo),
      homepage: a.homepage ?? null,
      category: a.category,
      description: a.description,
      tags: a.tags ?? [],
      install: installCommand(a),
      stars: a.stars,
      license: a.license,
      language: a.language,
      archived: a.archived,
      stale: a.stale,
      pushedAt: a.pushedAt ? a.pushedAt.slice(0, 10) : null,
      release: a.lastRelease ? { tag: a.lastRelease.tag, url: a.lastRelease.url } : null,
    })),
  };

  const template = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>OpenApps · macOS 开源应用收集</title>
<meta name="description" content="收录 ${apps.length} 个 macOS 开源应用，按分类整理，支持搜索与筛选。">
<link rel="canonical" href="https://macappbox.github.io/openapps/">
<meta property="og:url" content="https://macappbox.github.io/openapps/">
<style>
  :root {
    --bg: #f6f8fa; --panel: #ffffff; --border: #d0d7de; --text: #1f2328; --muted: #656d76;
    --accent: #0969da; --accent-soft: #ddf4ff; --star: #9a6700; --shadow: 0 1px 2px rgba(31,35,40,.06);
    --radius: 12px;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --bg: #0d1117; --panel: #161b22; --border: #30363d; --text: #e6edf3; --muted: #8b949e;
      --accent: #4493f8; --accent-soft: #121d2f; --star: #e3b341; --shadow: none;
    }
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; background: var(--bg); color: var(--text);
    font: 15px/1.6 -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Segoe UI", sans-serif;
  }
  a { color: var(--accent); text-decoration: none; }
  a:hover { text-decoration: underline; }
  header { background: var(--panel); border-bottom: 1px solid var(--border); padding: 28px 20px 22px; }
  .wrap { max-width: 1120px; margin: 0 auto; }
  h1 { margin: 0 0 6px; font-size: 26px; letter-spacing: -.01em; }
  .sub { color: var(--muted); margin: 0 0 16px; }
  .stats { display: flex; flex-wrap: wrap; gap: 8px; }
  .stat { background: var(--accent-soft); border-radius: 999px; padding: 3px 12px; font-size: 13px; }
  main { padding: 20px; }
  .toolbar { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 14px; position: sticky; top: 0; background: var(--bg); padding: 10px 0; z-index: 5; }
  input[type=search], select {
    background: var(--panel); color: var(--text); border: 1px solid var(--border);
    border-radius: 8px; padding: 8px 12px; font-size: 14px; font-family: inherit;
  }
  input[type=search] { flex: 1 1 260px; min-width: 200px; }
  input[type=search]:focus, select:focus { outline: 2px solid var(--accent); outline-offset: -1px; }
  .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
  .chip {
    background: var(--panel); border: 1px solid var(--border); border-radius: 999px;
    padding: 5px 13px; font-size: 13px; cursor: pointer; color: var(--text); font-family: inherit;
  }
  .chip.active { background: var(--accent); border-color: var(--accent); color: #fff; }
  section { margin-bottom: 30px; }
  section h2 { font-size: 19px; margin: 0 0 2px; }
  section .desc { color: var(--muted); margin: 0 0 12px; font-size: 13px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 12px; }
  .card {
    background: var(--panel); border: 1px solid var(--border); border-radius: var(--radius);
    padding: 14px 16px; box-shadow: var(--shadow); display: flex; flex-direction: column; gap: 8px;
  }
  .card h3 { margin: 0; font-size: 16px; display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
  .card p { margin: 0; color: var(--muted); font-size: 13.5px; flex: 1; }
  .meta { display: flex; flex-wrap: wrap; gap: 6px 12px; font-size: 12.5px; color: var(--muted); align-items: center; }
  .star { color: var(--star); font-weight: 600; }
  .tag { background: var(--bg); border: 1px solid var(--border); border-radius: 6px; padding: 0 6px; font-size: 12px; }
  .brew {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px;
    background: var(--bg); border: 1px solid var(--border); border-radius: 6px; padding: 4px 8px;
    display: flex; justify-content: space-between; gap: 8px; align-items: center; cursor: pointer;
  }
  .brew span { color: var(--muted); }
  .archived { color: #bf3989; font-size: 12px; }
  .empty { color: var(--muted); padding: 40px 0; text-align: center; }
  footer { border-top: 1px solid var(--border); padding: 20px; color: var(--muted); font-size: 13px; background: var(--panel); }
  .toast { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); background: #1f2328; color: #fff; padding: 8px 16px; border-radius: 8px; font-size: 13px; opacity: 0; transition: opacity .2s; pointer-events: none; }
  .toast.show { opacity: .92; }
</style>
</head>
<body>
<header>
  <div class="wrap">
    <h1>🍎 OpenApps · macOS 开源应用收集</h1>
    <p class="sub">只收真正开源、装上就能用的 macOS 应用。数据源在 <a href="https://github.com/macappbox/openapps/blob/main/data/apps.json" rel="noopener" target="_blank">data/apps.json</a>。</p>
    <div class="stats">
      <span class="stat">收录 <b id="stat-total"></b> 个应用</span>
      <span class="stat"><b id="stat-stars"></b> Star</span>
      <span class="stat">数据同步于 <b id="stat-date"></b></span>
    </div>
  </div>
</header>
<main class="wrap">
  <div class="toolbar">
    <input type="search" id="q" placeholder="搜索应用名、简介、标签、语言…" autocomplete="off">
    <select id="sort">
      <option value="stars">按 Star 排序</option>
      <option value="name">按名称排序</option>
      <option value="recent">按最近提交排序</option>
    </select>
    <label style="font-size:13px;color:var(--muted);display:flex;align-items:center;gap:6px;">
      <input type="checkbox" id="brew-only"> 仅看可用 Homebrew 安装
    </label>
  </div>
  <div class="chips" id="chips"></div>
  <div id="list"></div>
  <div class="empty" id="empty" hidden>没有匹配的应用，换个关键词试试。</div>
</main>
<footer>
  <div class="wrap">
    发现了好用的开源应用？<a href="https://github.com/macappbox/openapps/issues/new?template=submit-app.yml" rel="noopener" target="_blank">提交一个</a> ·
    <a href="https://github.com/macappbox/openapps" rel="noopener" target="_blank">GitHub 仓库</a> ·
    许可证以各项目仓库为准
    <br>
    维护者：<a href="https://www.macappbox.com" target="_blank" rel="noopener">www.macappbox.com</a>
  </div>
</footer>
<div class="toast" id="toast">已复制</div>
<script id="data" type="application/json">__DATA__</script>
<script>
const DATA = JSON.parse(document.getElementById('data').textContent);
const catMap = Object.fromEntries(DATA.categories.map(c => [c.id, c]));
let activeCat = 'all';

const $ = id => document.getElementById(id);
const fmtStars = n => n == null ? '—' : n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'k' : String(n);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

$('stat-total').textContent = DATA.total;
$('stat-stars').textContent = DATA.totalStars.toLocaleString('en-US');
$('stat-date').textContent = DATA.generatedAt;

function renderChips() {
  const chips = [{ id: 'all', icon: '🗂️', name: '全部', count: DATA.total }, ...DATA.categories];
  $('chips').innerHTML = chips.map(c =>
    '<button class="chip' + (c.id === activeCat ? ' active' : '') + '" data-cat="' + c.id + '">' +
    c.icon + ' ' + esc(c.name) + ' · ' + c.count + '</button>').join('');
}

function matches(app, q) {
  if (!q) return true;
  const hay = [app.name, app.repo, app.description, app.language, app.license, ...app.tags].join(' ').toLowerCase();
  return q.split(/\\s+/).every(t => hay.includes(t));
}

function render() {
  const q = $('q').value.trim().toLowerCase();
  const sort = $('sort').value;
  const brewOnly = $('brew-only').checked;
  let list = DATA.apps.filter(a => (activeCat === 'all' || a.category === activeCat) && matches(a, q) && (!brewOnly || a.install));
  list.sort((a, b) => {
    if (sort === 'name') return a.name.localeCompare(b.name, 'zh-CN');
    if (sort === 'recent') return (b.pushedAt || '').localeCompare(a.pushedAt || '');
    return (b.stars || 0) - (a.stars || 0);
  });

  const groups = DATA.categories
    .map(c => ({ ...c, apps: list.filter(a => a.category === c.id) }))
    .filter(g => g.apps.length);

  $('list').innerHTML = groups.map(g =>
    '<section><h2>' + g.icon + ' ' + esc(g.name) + '</h2><p class="desc">' + esc(g.description) + '</p><div class="grid">' +
    g.apps.map(card).join('') + '</div></section>').join('');
  $('empty').hidden = list.length > 0;
}

function card(app) {
  const tags = app.tags.map(t => '<span class="tag">' + esc(t) + '</span>').join('');
  const brew = app.install
    ? '<div class="brew" data-brew="' + esc(app.install) + '" title="点击复制"><code>' + esc(app.install) + '</code><span>复制</span></div>'
    : '';
  return '<article class="card">' +
    '<h3><a href="' + app.url + '" target="_blank" rel="nofollow noopener">' + esc(app.name) + '</a>' +
      (app.homepage ? ' <a href="' + app.homepage + '" target="_blank" rel="nofollow noopener" style="font-size:12px;font-weight:400">官网</a>' : '') +
      (app.archived ? ' <span class="archived">已归档</span>' : app.stale ? ' <span class="archived">维护停滞</span>' : '') + '</h3>' +
    '<p>' + esc(app.description) + '</p>' +
    '<div class="meta"><span class="star">★ ' + fmtStars(app.stars) + '</span>' +
      (app.language ? '<span>' + esc(app.language) + '</span>' : '') +
      (app.license ? '<span>' + esc(app.license) + '</span>' : '') +
      (app.pushedAt ? '<span>更新于 ' + app.pushedAt + '</span>' : '') + tags + '</div>' +
    brew + '</article>';
}

$('chips').addEventListener('click', e => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  activeCat = btn.dataset.cat;
  renderChips();
  render();
});
['q', 'sort', 'brew-only'].forEach(id => $(id).addEventListener('input', render));
$('list').addEventListener('click', e => {
  const el = e.target.closest('.brew');
  if (!el) return;
  navigator.clipboard.writeText(el.dataset.brew);
  const toast = $('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1400);
});

renderChips();
render();
</script>
</body>
</html>
`;

  return template.replace('__DATA__', JSON.stringify(payload).replace(/</g, '\\u003c'));
}

/* ------------------------------- 输出 ------------------------------- */

const targets = [
  { file: 'README.md', content: buildReadme() },
  { file: path.join('site', 'index.html'), content: buildSite() },
];

let stale = false;
for (const t of targets) {
  const abs = path.join(ROOT, t.file);
  const current = await readFile(abs, 'utf8').catch(() => null);
  if (current === t.content) continue;
  if (CHECK_ONLY) {
    console.error(`✗ ${t.file} 与数据不一致，请运行 npm run build`);
    stale = true;
  } else {
    await mkdir(path.dirname(abs), { recursive: true });
    await writeFile(abs, t.content, 'utf8');
    console.log(`已生成 ${t.file}`);
  }
}

if (CHECK_ONLY) {
  if (stale) process.exit(1);
  console.log('✓ README.md 与 site/index.html 均是最新的');
} else {
  console.log(`完成：${apps.length} 个应用，${categories.length} 个分类`);
}
