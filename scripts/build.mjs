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

// 编辑精选的展示顺序（仅影响排版顺序，是否精选由 apps.json 的 featured 字段决定）
const FEATURED_ORDER = [
  'Rectangle', 'Ice', 'iTerm2', 'Ghostty', 'IINA', 'OBS Studio',
  'Mole', 'Stats', 'LocalSend', 'Zen Browser', 'Ollama', 'Cherry Studio',
  'Logseq', 'MarkText', 'draw.io Desktop', 'Cryptomator', 'Telegram Desktop', 'PlayCover',
];
const featured = apps
  .filter((a) => a.featured)
  .sort((a, b) => {
    const ia = FEATURED_ORDER.indexOf(a.name);
    const ib = FEATURED_ORDER.indexOf(b.name);
    return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib) || (b.stars ?? 0) - (a.stars ?? 0);
  });

// 分类主题色（用于站点图标块、卡片角标）
const CAT_COLORS = {
  productivity: '#2563eb', system: '#0891b2', developer: '#7c3aed', media: '#e11d48',
  notes: '#d97706', communication: '#16a34a', ai: '#9333ea', browser: '#0d9488',
  security: '#dc2626', utilities: '#475569', design: '#db2777', games: '#1d4ed8',
};

const totalStars = apps.reduce((sum, a) => sum + (a.stars ?? 0), 0);
const subTotal = grouped.reduce((sum, g) => sum + (g.children?.length ?? 0), 0);
const nativeCount = apps.filter((a) => ['Swift', 'Objective-C', 'C', 'C++'].includes(a.language)).length;
const staleCount = apps.filter((a) => a.stale).length;
const brewCount = apps.filter((a) => installCommand(a)).length;
const syncDate = generatedAt ? generatedAt.slice(0, 10) : '未知';

function dateOnly(iso) {
  return iso ? iso.slice(0, 10) : '—';
}

function licenseLabel(app) {
  if (!app.license) return '—';
  return app.license;
}

function escHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function letterOf(name) {
  const m = name.match(/[A-Za-z0-9\u4e00-\u9fa5]/);
  return m ? m[0].toUpperCase() : '?';
}

const catById = Object.fromEntries(grouped.map((g) => [g.id, g]));

/* ------------------------------- README ------------------------------- */

function buildReadme() {
  const toc = grouped
    .map((g) => {
      const head = `- [${g.icon} ${g.name}](#${g.id}) · ${g.apps.length}`;
      const subs = (g.children ?? [])
        .map((sub) => {
          const n = g.apps.filter((a) => a.subcategory === sub.id).length;
          return `  - [${sub.name}](#${g.id}-${sub.id}) · ${n}`;
        })
        .join('\n');
      return subs ? `${head}\n${subs}` : head;
    })
    .join('\n');

  const subNameOf = (g, app) => g.children?.find((s) => s.id === app.subcategory)?.name ?? '';

  const featuredRows = featured
    .map((app) => {
      const g = catById[app.category];
      const install = installCommand(app);
      const sub = subNameOf(g, app);
      return `| ✨ [${escapeMd(app.name)}](${repoUrl(app.repo)}) | ${g.icon} ${g.name}${sub ? ` · ${sub}` : ''} | ${escapeMd(app.description)} | ${install ? `\`${install}\`` : '—'} |`;
    })
    .join('\n');

  const sections = grouped
    .map((g) => {
      const parts = [
        `<a id="${g.id}"></a>`,
        '',
        `## ${g.icon} ${g.name}`,
        '',
        `> ${g.description}`,
        '',
      ];
      for (const sub of g.children ?? []) {
        const rows = g.apps
          .filter((app) => app.subcategory === sub.id)
          .map((app) => {
            const feat = app.featured ? '✨ ' : '';
            const name = `${feat}[${escapeMd(app.name)}](${repoUrl(app.repo)})${app.archived ? ' ⚠️' : app.stale ? ' ⏳' : ''}`;
            const desc = escapeMd(app.description) + (app.homepage ? ` [官网](${app.homepage})` : '');
            const install = installCommand(app);
            return `| ${name} | ${desc} | ${install ? `\`${install}\`` : '—'} | ${app.language ?? '—'} | ${licenseLabel(app)} | ${formatStars(app.stars)} | ${dateOnly(app.pushedAt)} |`;
          })
          .join('\n');
        parts.push(
          `<a id="${g.id}-${sub.id}"></a>`,
          '',
          `### ${sub.name}`,
          '',
          `> ${sub.description}`,
          '',
          '| 应用 | 简介 | 安装 | 语言 | 许可证 | ⭐ Star | 最近提交 |',
          '| --- | --- | --- | --- | --- | --- | --- |',
          rows,
          '',
        );
      }
      return parts.join('\n');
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

> 图例：✨ 编辑精选　⚠️ 已归档　⏳ 超过一年未提交　⭐ Star 数为 GitHub 实时数据，每日同步

## ✨ 编辑精选

从全部应用里挑出的 ${featured.length} 个「新 Mac 先装这些」：上手快、维护活跃，并且覆盖效率、开发、影音、AI、系统等主要场景。

| 应用 | 分类 | 简介 | 安装 |
| --- | --- | --- | --- |
${featuredRows}

## 目录

${toc}

${sections}
## 📊 统计

| 指标 | 数值 |
| --- | --- |
| 收录应用 | ${apps.length} |
| 分类 | ${categories.length} |
| 二级分类 | ${subTotal} |
| 编辑精选 | ${featured.length} |
| 可通过 Homebrew 安装 | ${brewCount} |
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

- \`data/apps.json\`：人工维护的应用清单（名称、仓库、分类与二级分类、中文简介、是否精选）
- \`data/categories.json\`：分类与二级分类定义（名称、图标、简介）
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
    subTotal,
    featuredOrder: featured.map((a) => a.name),
    categories: grouped.map((g) => ({
      id: g.id, name: g.name, icon: g.icon, description: g.description, count: g.apps.length,
      color: CAT_COLORS[g.id] || '#2563eb',
      children: (g.children ?? []).map((sub) => ({
        id: sub.id, name: sub.name, description: sub.description,
        count: g.apps.filter((a) => a.subcategory === sub.id).length,
      })),
    })),
    apps: apps.map((a) => ({
      name: a.name,
      repo: a.repo,
      url: repoUrl(a.repo),
      homepage: a.homepage ?? null,
      category: a.category,
      subcategory: a.subcategory,
      description: a.description,
      tags: a.tags ?? [],
      install: installCommand(a),
      stars: a.stars,
      license: a.license,
      language: a.language,
      archived: a.archived,
      stale: a.stale,
      featured: Boolean(a.featured),
      pushedAt: a.pushedAt ? a.pushedAt.slice(0, 10) : null,
      release: a.lastRelease ? { tag: a.lastRelease.tag, url: a.lastRelease.url } : null,
    })),
  };

  const heroStats = [
    `<span class="stat"><b>${apps.length}</b> 个应用</span>`,
    `<span class="stat"><b>${categories.length}</b> 个分类 · <b>${subTotal}</b> 个细分</span>`,
    `<span class="stat"><b>${brewCount}</b> 个可用 Homebrew 安装</span>`,
    `<span class="stat"><b>${formatStars(totalStars)}</b> Star 合计</span>`,
    `<span class="stat">每日同步 · 最近 <b>${syncDate}</b></span>`,
  ].join('');

  const categoryTiles = grouped
    .map((g) => {
      const subs = (g.children ?? [])
        .map((sub) => {
          const n = g.apps.filter((a) => a.subcategory === sub.id).length;
          return `<a href="#browse" data-pick-cat="${g.id}" data-pick-sub="${sub.id}">${escHtml(sub.name)}<span>${n}</span></a>`;
        })
        .join('');
      return `<div class="cat-tile" style="--c:${CAT_COLORS[g.id] || '#2563eb'}">
      <a class="cat-main" href="#browse" data-pick-cat="${g.id}">
        <span class="cat-ico" aria-hidden="true">${g.icon}</span>
        <span class="cat-body"><span class="cat-name">${escHtml(g.name)}<span class="cat-count">${g.apps.length}</span></span><span class="cat-desc">${escHtml(g.description)}</span></span>
      </a>
      <div class="cat-subs" aria-label="${escHtml(g.name)}的二级分类">${subs}</div>
    </div>`;
    })
    .join('\n      ');

  const sidebarCats = grouped
    .map((g) => {
      const subs = (g.children ?? [])
        .map((sub) => {
          const n = g.apps.filter((a) => a.subcategory === sub.id).length;
          return `<a class="side-sub" href="#browse" data-side-sub="${sub.id}" data-side-in="${g.id}"><span class="side-name">${escHtml(sub.name)}</span><span class="side-count">${n}</span></a>`;
        })
        .join('\n            ');
      return `<div class="side-cat" data-side-group="${g.id}">
          <div class="side-cat-row">
            <a class="side-link" href="#browse" data-side-cat="${g.id}"><span class="side-ico" aria-hidden="true">${g.icon}</span><span class="side-name">${escHtml(g.name)}</span><span class="side-count">${g.apps.length}</span></a>
            <button class="side-toggle" type="button" aria-label="展开 ${escHtml(g.name)} 的二级分类" aria-expanded="false"></button>
          </div>
          <div class="side-subs">
            ${subs}
          </div>
        </div>`;
    })
    .join('\n        ');

  const featuredHtml = featured
    .map((app, i) => {
      const g = catById[app.category];
      const sub = (g.children ?? []).find((s) => s.id === app.subcategory);
      const color = CAT_COLORS[app.category] || '#2563eb';
      const brew = installCommand(app);
      const tags = (app.tags || []).slice(0, 2).map((t) => `<span class="tag">${escHtml(t)}</span>`).join('');
      return `<article class="pick" style="--c:${color}">
        <span class="rank" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        <div class="card-head">
          <div class="tile" aria-hidden="true">${escHtml(letterOf(app.name))}</div>
          <div class="card-titles">
            <h3><a href="${repoUrl(app.repo)}" target="_blank" rel="nofollow noopener">${escHtml(app.name)}</a>${
              app.homepage ? `<a class="home-link" href="${escHtml(app.homepage)}" target="_blank" rel="nofollow noopener">官网↗</a>` : ''
            }</h3>
            <div class="sub">${g.icon} ${escHtml(g.name)}${sub ? ` · ${escHtml(sub.name)}` : ''}${app.language ? ` · ${escHtml(app.language)}` : ''}</div>
          </div>
        </div>
        <p class="desc">${escHtml(app.description)}</p>
        <div class="pick-meta">
          <span class="star">★ ${formatStars(app.stars)}</span>
          ${app.license ? `<span class="badge">${escHtml(app.license)}</span>` : ''}
          ${tags}
        </div>
        ${brew ? `<button class="brew" type="button" data-brew="${escHtml(brew)}" title="点击复制安装命令"><code>${escHtml(brew)}</code><span>复制</span></button>` : ''}
      </article>`;
    })
    .join('\n      ');

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: 'OpenApps · macOS 开源应用收集',
        url: 'https://macappbox.github.io/openapps/',
        description: `收录 ${apps.length} 个真正开源、装上就能用的 macOS 应用，支持搜索、分类筛选与一键复制 Homebrew 安装命令。`,
        inLanguage: 'zh-CN',
      },
      {
        '@type': 'ItemList',
        name: '编辑精选：新 Mac 先装这些开源应用',
        numberOfItems: featured.length,
        itemListElement: featured.map((a, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: a.name,
          url: repoUrl(a.repo),
        })),
      },
    ],
  }).replace(/</g, '\\u003c');

  const template = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>OpenApps · macOS 开源应用精选（${apps.length} 个）</title>
<meta name="description" content="收录 ${apps.length} 个真正开源、装上就能用的 macOS 应用：效率、开发、影音、AI、系统、安全与设计，按分类浏览，一键复制 Homebrew 安装命令。">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0c0f14" media="(prefers-color-scheme: dark)">
<link rel="canonical" href="https://macappbox.github.io/openapps/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="OpenApps">
<meta property="og:title" content="OpenApps · macOS 开源应用精选（${apps.length} 个）">
<meta property="og:description" content="发现好用的开源 Mac 应用：编辑精选、分类浏览、一键复制 Homebrew 安装命令。">
<meta property="og:url" content="https://macappbox.github.io/openapps/">
<meta property="og:locale" content="zh_CN">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="OpenApps · macOS 开源应用精选">
<meta name="twitter:description" content="收录 ${apps.length} 个真正开源的 macOS 应用，按分类浏览与搜索。">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='22' fill='%232563eb'/%3E%3Ctext x='50' y='68' font-size='56' text-anchor='middle'%3E%F0%9F%8D%8E%3C/text%3E%3C/svg%3E">
<script type="application/ld+json">${jsonLd}</script>
<style>
  :root {
    color-scheme: light;
    --bg: #f6f7f9; --surface: #ffffff; --surface-2: #f1f4f8; --border: #e4e8ef; --border-strong: #d3d9e3;
    --text: #0f172a; --text-2: #334155; --muted: #667085;
    --brand: #2563eb; --brand-2: #1d4ed8; --brand-soft: #eaf1ff;
    --emerald: #047857; --emerald-soft: #e6f6ef; --amber: #b45309; --amber-soft: #fdf2df;
    --rose: #be123c; --rose-soft: #fde7ee; --star: #b45309;
    --shadow-sm: 0 1px 2px rgba(15,23,42,.05); --shadow-md: 0 18px 40px -22px rgba(15,23,42,.28);
    --radius: 14px; --radius-sm: 10px;
  }
  html[data-theme="dark"] {
    color-scheme: dark;
    --bg: #0c0f14; --surface: #141923; --surface-2: #1a212e; --border: #263041; --border-strong: #344156;
    --text: #e9eef7; --text-2: #c3ccd9; --muted: #8e9bb0;
    --brand: #6ea8ff; --brand-2: #8cbcff; --brand-soft: #16243c;
    --emerald: #4ade80; --emerald-soft: #122a20; --amber: #fbbf24; --amber-soft: #2c2210;
    --rose: #fb7185; --rose-soft: #2e141b; --star: #fbbf24;
    --shadow-sm: none; --shadow-md: 0 24px 50px -24px rgba(0,0,0,.8);
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; scroll-padding-top: 96px; }
  body {
    margin: 0; background: var(--bg); color: var(--text);
    font: 15px/1.65 -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Segoe UI", "Noto Sans SC", sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  a { color: var(--brand); text-decoration: none; }
  a:hover { text-decoration: underline; }
  button { font-family: inherit; }
  .wrap { max-width: 1440px; margin: 0 auto; padding: 0 20px; }
  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

  /* 顶部栏 */
  .nav {
    position: sticky; top: 0; z-index: 30; height: 56px;
    background: color-mix(in srgb, var(--bg) 84%, transparent);
    -webkit-backdrop-filter: saturate(1.4) blur(12px); backdrop-filter: saturate(1.4) blur(12px);
    border-bottom: 1px solid var(--border);
  }
  .nav-inner { display: flex; align-items: center; gap: 10px; height: 56px; }
  .brand { display: flex; align-items: center; gap: 8px; font-weight: 750; font-size: 16px; color: var(--text); letter-spacing: -.01em; }
  .brand:hover { text-decoration: none; }
  .brand-mark { width: 26px; height: 26px; border-radius: 8px; display: grid; place-items: center; background: var(--brand); color: #fff; font-size: 14px; }
  .nav-right { margin-left: auto; display: flex; align-items: center; gap: 8px; }
  .icon-btn.menu-btn { display: none; }
  .icon-btn {
    height: 34px; min-width: 34px; padding: 0 10px; border-radius: 9px; border: 1px solid var(--border);
    background: var(--surface); color: var(--text-2); font-size: 13px; cursor: pointer;
    display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  }
  .icon-btn:hover { border-color: var(--border-strong); color: var(--text); text-decoration: none; }

  /* 左侧导航 + 主内容骨架 */
  .shell { max-width: 1440px; margin: 0 auto; padding: 0 20px; display: grid; grid-template-columns: 224px minmax(0, 1fr); gap: 28px; align-items: start; }
  .sidebar { position: sticky; top: 56px; height: calc(100vh - 56px); overflow-y: auto; padding: 24px 2px 28px 0; scrollbar-width: thin; }
  .side-mobile-head { display: none; }
  .side-group + .side-group { margin-top: 22px; }
  .side-label { padding: 0 10px; margin: 0 0 6px; font-size: 10.5px; font-weight: 700; letter-spacing: .09em; text-transform: uppercase; color: var(--brand); opacity: .9; }
  .side-link {
    display: flex; align-items: center; gap: 8px; padding: 7px 10px; margin: 1px 0;
    border-left: 2px solid transparent; border-radius: 0 8px 8px 0;
    color: var(--muted); font-size: 13px; line-height: 1.4;
    transition: background .12s, color .12s, border-color .12s;
  }
  .side-link:hover { color: var(--text); border-left-color: var(--border-strong); background: color-mix(in srgb, var(--surface-2) 75%, transparent); text-decoration: none; }
  .side-link.active { color: var(--brand); border-left-color: var(--brand); background: color-mix(in srgb, var(--brand) 8%, transparent); font-weight: 650; }
  .side-ico { flex: none; width: 18px; text-align: center; font-size: 13.5px; line-height: 1; }
  .side-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .side-count { margin-left: auto; font-size: 10.5px; opacity: .72; font-variant-numeric: tabular-nums; }
  .side-cat { margin: 1px 0; }
  .side-cat-row { display: flex; align-items: center; gap: 2px; }
  .side-cat-row .side-link { flex: 1; min-width: 0; }
  .side-toggle {
    flex: none; width: 22px; height: 26px; border: 0; background: none; color: var(--muted);
    cursor: pointer; border-radius: 6px; display: grid; place-items: center;
    transition: background .12s, color .12s;
  }
  .side-toggle::before {
    content: ""; width: 5px; height: 5px; border-right: 1.5px solid currentColor; border-bottom: 1.5px solid currentColor;
    transform: rotate(-45deg) translate(-1px, -1px); transition: transform .15s;
  }
  .side-toggle:hover { background: var(--surface-2); color: var(--text); }
  .side-cat.open > .side-cat-row .side-toggle::before { transform: rotate(45deg) translate(-1px, -1px); }
  .side-subs { display: none; margin: 0 0 4px 20px; padding-left: 6px; border-left: 1px solid var(--border); }
  .side-cat.open > .side-subs { display: block; }
  .side-sub {
    display: flex; align-items: center; gap: 6px; padding: 4px 8px; margin: 1px 0;
    border-radius: 6px; color: var(--muted); font-size: 12px; line-height: 1.45;
  }
  .side-sub:hover { color: var(--text); background: color-mix(in srgb, var(--surface-2) 75%, transparent); text-decoration: none; }
  .side-sub.active { color: var(--brand); background: color-mix(in srgb, var(--brand) 8%, transparent); font-weight: 650; }
  .side-link.parent { color: var(--text); font-weight: 600; border-left-color: color-mix(in srgb, var(--brand) 45%, transparent); }
  .content { min-width: 0; }
  .scrim { display: none; }

  /* Hero */
  .hero {
    position: relative; overflow: hidden; padding: 48px 0 38px; text-align: center;
    background:
      radial-gradient(60% 90% at 50% -10%, color-mix(in srgb, var(--brand) 16%, transparent), transparent 70%),
      radial-gradient(40% 60% at 88% 10%, color-mix(in srgb, #9333ea 10%, transparent), transparent 70%);
  }
  .hero-in { max-width: 820px; margin: 0 auto; padding: 0 8px; }
  .hero-eyebrow {
    display: inline-flex; align-items: center; gap: 8px; font-size: 12.5px; font-weight: 600;
    color: var(--brand); background: var(--brand-soft); border: 1px solid color-mix(in srgb, var(--brand) 22%, transparent);
    border-radius: 999px; padding: 4px 12px; margin-bottom: 18px;
  }
  .hero h1 { margin: 0 auto 14px; max-width: 820px; font-size: clamp(30px, 5vw, 48px); line-height: 1.15; letter-spacing: -.03em; font-weight: 800; }
  .hero h1 em { font-style: normal; color: var(--brand); }
  .hero-lede { margin: 0 auto 24px; max-width: 660px; color: var(--muted); font-size: clamp(15px, 1.6vw, 17px); }
  .hero-search { display: flex; align-items: center; gap: 10px; max-width: 620px; margin: 0 auto 18px; background: var(--surface); border: 1px solid var(--border-strong); border-radius: 14px; padding: 6px 8px 6px 16px; box-shadow: var(--shadow-md); }
  .hero-search:focus-within { border-color: var(--brand); box-shadow: 0 0 0 4px color-mix(in srgb, var(--brand) 18%, transparent), var(--shadow-md); }
  .hero-search svg { flex: none; color: var(--muted); }
  .hero-search input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; color: var(--text); font: inherit; font-size: 15.5px; padding: 8px 0; }
  .hero-search input::placeholder { color: var(--muted); }
  .kbd { flex: none; font-size: 11.5px; color: var(--muted); border: 1px solid var(--border); border-bottom-width: 2px; border-radius: 6px; padding: 1px 7px; background: var(--surface-2); }
  .hero-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-bottom: 22px; }
  .btn { display: inline-flex; align-items: center; gap: 6px; padding: 9px 16px; border-radius: 10px; font-size: 14px; font-weight: 600; border: 1px solid var(--border-strong); color: var(--text); background: var(--surface); cursor: pointer; }
  .btn:hover { text-decoration: none; border-color: var(--brand); color: var(--brand); }
  .btn.primary { background: var(--brand); border-color: var(--brand); color: #fff; }
  .btn.primary:hover { background: var(--brand-2); border-color: var(--brand-2); color: #fff; }
  .stats { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; font-size: 12.5px; color: var(--muted); }
  .stat { background: var(--surface); border: 1px solid var(--border); border-radius: 999px; padding: 4px 12px; }
  .stat b { color: var(--text); font-weight: 650; }

  /* 通用 section */
  section.block { padding: 40px 0 8px; }
  .sec-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; margin-bottom: 18px; flex-wrap: wrap; }
  .eyebrow { font-size: 11.5px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--brand); margin: 0 0 6px; }
  .sec-head h2 { margin: 0; font-size: clamp(21px, 2.6vw, 27px); letter-spacing: -.02em; line-height: 1.25; }
  .sec-head .sec-desc { margin: 6px 0 0; color: var(--muted); font-size: 13.5px; max-width: 680px; }
  .sec-link { font-size: 13px; color: var(--muted); white-space: nowrap; padding-bottom: 4px; }
  .sec-link:hover { color: var(--brand); text-decoration: none; }

  /* 编辑精选 */
  .picks { display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 14px; }
  .pick {
    position: relative; display: flex; flex-direction: column; gap: 10px; overflow: hidden;
    background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
    padding: 18px 18px 16px; box-shadow: var(--shadow-sm); transition: border-color .15s, box-shadow .15s, transform .15s;
  }
  .pick::before { content: ""; position: absolute; inset: 0 0 auto 0; height: 3px; background: linear-gradient(90deg, var(--c), color-mix(in srgb, var(--c) 25%, transparent)); }
  .pick:hover { border-color: color-mix(in srgb, var(--c) 45%, var(--border)); box-shadow: var(--shadow-md); transform: translateY(-1px); }
  .pick .rank { position: absolute; top: 12px; right: 14px; font-size: 12px; font-weight: 700; color: var(--muted); font-variant-numeric: tabular-nums; letter-spacing: .04em; }
  .pick .desc { font-size: 13.5px; color: var(--text-2); margin: 0; flex: 1; }
  .pick-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; font-size: 12px; color: var(--muted); }
  .pick .brew { margin-top: 2px; }

  /* 卡片通用头部 */
  .card-head { display: flex; align-items: center; gap: 11px; min-width: 0; }
  .tile {
    flex: none; width: 38px; height: 38px; border-radius: 11px; display: grid; place-items: center;
    font-weight: 750; font-size: 16px; color: var(--c);
    background: color-mix(in srgb, var(--c) 13%, transparent);
    border: 1px solid color-mix(in srgb, var(--c) 24%, transparent);
  }
  html[data-theme="dark"] .tile { color: color-mix(in srgb, var(--c) 55%, #fff); background: color-mix(in srgb, var(--c) 24%, transparent); }
  .card-titles { min-width: 0; flex: 1; }
  .card-titles h3 { margin: 0; font-size: 15.5px; line-height: 1.3; letter-spacing: -.01em; display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; padding-right: 22px; }
  .pick .card-titles h3 { padding-right: 0; }
  .card-titles h3 a { color: var(--text); }
  .card-titles h3 a:hover { color: var(--brand); text-decoration: none; }
  .home-link { font-size: 11.5px; font-weight: 500; color: var(--muted); }
  .home-link:hover { color: var(--brand); }
  .sub { margin-top: 2px; font-size: 12px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  /* 分类浏览 */
  .cat-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 10px; align-items: stretch; }
  .cat-tile {
    display: flex; flex-direction: column; padding: 13px 14px 11px; border-radius: 12px;
    background: var(--surface); border: 1px solid var(--border); color: var(--text);
    transition: border-color .15s, box-shadow .15s, transform .15s;
  }
  .cat-tile:hover { border-color: color-mix(in srgb, var(--c) 50%, var(--border)); box-shadow: var(--shadow-sm); transform: translateY(-1px); }
  .cat-main { display: flex; align-items: flex-start; gap: 11px; color: inherit; margin-bottom: 10px; }
  .cat-main:hover { text-decoration: none; }
  .cat-main:hover .cat-name { color: var(--c); }
  .cat-ico {
    flex: none; width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; font-size: 17px;
    background: color-mix(in srgb, var(--c) 12%, transparent);
  }
  html[data-theme="dark"] .cat-ico { background: color-mix(in srgb, var(--c) 24%, transparent); }
  .cat-body { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 2px; }
  .cat-name { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-weight: 650; font-size: 14px; transition: color .12s; }
  .cat-count { font-size: 12px; font-weight: 600; color: var(--muted); font-variant-numeric: tabular-nums; }
  .cat-desc { font-size: 12px; color: var(--muted); line-height: 1.45; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .cat-subs { display: flex; flex-wrap: wrap; gap: 4px; margin-top: auto; padding-top: 10px; border-top: 1px dashed var(--border); }
  .cat-subs a {
    display: inline-flex; align-items: center; gap: 4px; font-size: 11px; line-height: 1.6;
    color: var(--muted); background: var(--surface-2); border-radius: 5px; padding: 1px 6px;
    transition: color .12s, background .12s;
  }
  .cat-subs a span { font-size: 10px; opacity: .7; font-variant-numeric: tabular-nums; }
  .cat-subs a:hover { color: var(--c); background: color-mix(in srgb, var(--c) 11%, transparent); text-decoration: none; }

  /* 浏览工具栏 */
  .toolbar {
    position: sticky; top: 56px; z-index: 10; background: color-mix(in srgb, var(--bg) 90%, transparent);
    -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px);
    border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
    padding: 12px 0; margin: 0 0 18px;
  }
  .toolbar-row { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
  .toolbar-row + .toolbar-row { margin-top: 10px; }
  .search-mini { display: flex; align-items: center; gap: 8px; flex: 1 1 240px; min-width: 200px; background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 0 12px; }
  .search-mini:focus-within { border-color: var(--brand); box-shadow: 0 0 0 3px color-mix(in srgb, var(--brand) 16%, transparent); }
  .search-mini svg { color: var(--muted); flex: none; }
  .search-mini input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; color: var(--text); font: inherit; font-size: 14px; padding: 8px 0; }
  select {
    background: var(--surface); color: var(--text); border: 1px solid var(--border); border-radius: 10px;
    padding: 8px 10px; font-size: 13.5px; font-family: inherit; cursor: pointer;
  }
  select:focus-visible, .btn:focus-visible, .icon-btn:focus-visible, .chip:focus-visible, .brew:focus-visible, .cat-tile:focus-visible, .side-link:focus-visible, .side-sub:focus-visible, .side-toggle:focus-visible, .cat-main:focus-visible, .cat-subs a:focus-visible {
    outline: 2px solid var(--brand); outline-offset: 2px;
  }
  .toggle { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: var(--text-2); background: var(--surface); border: 1px solid var(--border); border-radius: 999px; padding: 5px 11px; cursor: pointer; user-select: none; }
  .toggle input { accent-color: var(--brand); margin: 0; }
  .toggle:has(input:checked) { border-color: var(--brand); background: var(--brand-soft); color: var(--brand); font-weight: 600; }
  .toolbar-end { margin-left: auto; display: flex; align-items: center; gap: 8px; }
  .count { font-size: 12.5px; color: var(--muted); white-space: nowrap; }
  .count b { color: var(--text); }
  .clear-btn { border: 0; background: none; color: var(--brand); font-size: 12.5px; cursor: pointer; padding: 4px 2px; }
  .clear-btn:hover { text-decoration: underline; }
  .chips { display: flex; flex-wrap: wrap; gap: 6px; }
  .chip {
    background: var(--surface); border: 1px solid var(--border); border-radius: 999px;
    padding: 5px 12px; font-size: 12.5px; cursor: pointer; color: var(--text-2); white-space: nowrap;
    transition: border-color .12s, background .12s, color .12s;
  }
  .chip:hover { border-color: var(--border-strong); color: var(--text); }
  .chip.active { background: var(--brand); border-color: var(--brand); color: #fff; font-weight: 600; }
  .chip .n { opacity: .65; margin-left: 4px; font-variant-numeric: tabular-nums; }
  .chip.mini { padding: 3px 10px; font-size: 12px; }
  .sub-label { font-size: 12px; color: var(--muted); white-space: nowrap; padding-right: 2px; }

  /* 列表与卡片 */
  .cat-block { padding: 6px 0 26px; }
  .cat-block-head { margin-bottom: 12px; }
  .cat-block-head h2 { display: flex; align-items: center; gap: 9px; margin: 0; font-size: 19px; letter-spacing: -.01em; }
  .cat-block-head .cat-ico { width: 30px; height: 30px; font-size: 15px; border-radius: 9px; }
  .cat-block-head h2 .num { font-size: 12.5px; font-weight: 600; color: var(--muted); background: var(--surface-2); border-radius: 999px; padding: 1px 8px; }
  .cat-block-head p { margin: 5px 0 0; color: var(--muted); font-size: 13px; }
  .sub-block { margin-top: 16px; }
  .sub-head { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; margin: 0 0 9px; }
  .sub-head h3 { margin: 0; font-size: 13.5px; font-weight: 650; letter-spacing: -.005em; display: inline-flex; align-items: center; gap: 7px; }
  .sub-head h3::before { content: ""; width: 3px; height: 12px; border-radius: 2px; background: var(--brand); opacity: .8; }
  .sub-head .num { font-size: 11.5px; font-weight: 600; color: var(--muted); background: var(--surface-2); border-radius: 999px; padding: 0 7px; font-variant-numeric: tabular-nums; }
  .sub-head .sub-desc { font-size: 12px; color: var(--muted); }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 12px; }
  .card {
    background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius);
    padding: 14px 15px; box-shadow: var(--shadow-sm); display: flex; flex-direction: column; gap: 9px;
    transition: border-color .15s, box-shadow .15s;
  }
  .card:hover { border-color: color-mix(in srgb, var(--c) 40%, var(--border)); box-shadow: var(--shadow-md); }
  .card .desc { margin: 0; color: var(--text-2); font-size: 13px; line-height: 1.55; flex: 1; }
  .badges { display: flex; flex-wrap: wrap; gap: 5px; align-items: center; }
  .tag { font-size: 11.5px; color: var(--muted); background: var(--surface-2); border-radius: 6px; padding: 1px 7px; }
  .badge { font-size: 11px; font-weight: 600; border-radius: 6px; padding: 1px 7px; color: var(--emerald); background: var(--emerald-soft); white-space: nowrap; }
  .badge.warn { color: var(--amber); background: var(--amber-soft); }
  .badge.danger { color: var(--rose); background: var(--rose-soft); }
  .badge.pick { color: var(--brand); background: var(--brand-soft); }
  .hint { font-size: 11.5px; color: var(--muted); }
  .meta { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 10px; font-size: 12px; color: var(--muted); }
  .star { color: var(--star); font-weight: 650; white-space: nowrap; }
  .meta a { color: var(--muted); }
  .meta a:hover { color: var(--brand); }
  .brew {
    display: flex; justify-content: space-between; align-items: center; gap: 8px; width: 100%;
    font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace; font-size: 11.5px;
    background: var(--surface-2); border: 1px solid var(--border); border-radius: 8px; padding: 5px 9px;
    color: var(--text-2); cursor: pointer; text-align: left; transition: border-color .12s, color .12s;
  }
  .brew:hover { border-color: var(--brand); color: var(--text); }
  .brew code { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: inherit; }
  .brew span { flex: none; color: var(--muted); font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif; font-size: 11px; }
  .brew:hover span { color: var(--brand); }
  .empty { color: var(--muted); padding: 56px 0; text-align: center; font-size: 14px; }

  /* 贡献区 */
  .contribute { margin: 26px 0 40px; border: 1px solid var(--border); border-radius: 18px; background: var(--surface); padding: 28px; display: grid; grid-template-columns: 1.1fr 1fr; gap: 26px; align-items: center; }
  .contribute h2 { margin: 0 0 8px; font-size: 22px; letter-spacing: -.02em; }
  .contribute p { margin: 0 0 16px; color: var(--muted); font-size: 13.5px; }
  .steps { display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
  .steps li { display: flex; gap: 10px; align-items: flex-start; font-size: 13px; color: var(--text-2); }
  .step-n { flex: none; width: 22px; height: 22px; border-radius: 7px; display: grid; place-items: center; font-size: 11.5px; font-weight: 700; background: var(--brand-soft); color: var(--brand); }
  .steps code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; background: var(--surface-2); border: 1px solid var(--border); border-radius: 5px; padding: 0 5px; }

  footer { border-top: 1px solid var(--border); background: var(--surface); padding: 30px 0 26px; color: var(--muted); font-size: 13px; }
  .foot-grid { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 18px 32px; }
  .foot-brand { max-width: 360px; }
  .foot-brand .brand { margin-bottom: 8px; }
  .foot-brand p { margin: 0; font-size: 12.5px; line-height: 1.6; }
  .foot-links { display: flex; flex-wrap: wrap; gap: 8px 22px; align-content: flex-start; }
  .foot-links a { color: var(--text-2); font-size: 13px; }
  .foot-bottom { margin-top: 22px; padding-top: 16px; border-top: 1px solid var(--border); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 16px; font-size: 12px; }

  .toast { position: fixed; bottom: 26px; left: 50%; transform: translate(-50%, 8px); background: var(--text); color: var(--bg); padding: 8px 16px; border-radius: 10px; font-size: 13px; opacity: 0; transition: opacity .2s, transform .2s; pointer-events: none; z-index: 50; }
  .toast.show { opacity: .95; transform: translate(-50%, 0); }

  @media (max-width: 1023px) {
    .shell { display: block; }
    .icon-btn.menu-btn { display: inline-flex; }
    body.nav-open { overflow: hidden; }
    .sidebar {
      position: fixed; top: 0; left: 0; bottom: 0; z-index: 45;
      width: 280px; max-width: 84vw; height: 100vh;
      background: var(--surface); border-right: 1px solid var(--border);
      padding: 12px 14px 28px; box-shadow: var(--shadow-md);
      transform: translateX(-102%); visibility: hidden; transition: transform .22s ease, visibility .22s;
    }
    .sidebar.open { transform: translateX(0); visibility: visible; }
    .side-mobile-head {
      display: flex; align-items: center; justify-content: space-between;
      padding: 2px 4px 12px; margin-bottom: 12px; border-bottom: 1px solid var(--border);
      font-size: 14px; font-weight: 700;
    }
    .side-close { width: 28px; height: 28px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface-2); color: var(--text-2); cursor: pointer; font-size: 13px; line-height: 1; }
    .side-label { padding: 0 8px; }
    .side-link { padding: 8px 8px; font-size: 13.5px; }
    .side-toggle { width: 28px; height: 28px; }
    .side-sub { padding: 6px 8px; font-size: 13px; }
    .scrim { display: block; position: fixed; inset: 0; z-index: 40; background: rgba(8, 12, 20, .5); opacity: 0; pointer-events: none; transition: opacity .2s; }
    .scrim.show { opacity: 1; pointer-events: auto; }
  }
  @media (max-width: 860px) {
    .hero { padding: 38px 0 30px; }
    .contribute { grid-template-columns: 1fr; padding: 22px; }
    .toolbar { position: static; margin-bottom: 14px; }
  }
  @media (max-width: 520px) {
    .grid, .picks { grid-template-columns: 1fr; }
    .count { margin-left: 0; }
    .toolbar-end { margin-left: 0; width: 100%; flex-wrap: wrap; }
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    * { transition: none !important; }
  }
</style>
</head>
<body>
<header class="nav">
  <div class="wrap nav-inner">
    <button class="icon-btn menu-btn" id="menu" type="button" aria-label="打开分类导航" aria-controls="sidebar" aria-expanded="false">☰</button>
    <a class="brand" href="#top"><span class="brand-mark" aria-hidden="true">🍎</span>OpenApps</a>
    <div class="nav-right">
      <button class="icon-btn" id="theme" type="button" aria-label="切换浅色/深色主题">🌙</button>
      <a class="icon-btn" href="https://github.com/macappbox/openapps" target="_blank" rel="noopener" aria-label="GitHub 仓库">GitHub</a>
    </div>
  </div>
</header>

<a id="top"></a>
<div class="shell">
  <aside class="sidebar" id="sidebar" aria-label="站点导航">
    <div class="side-mobile-head"><span>浏览分类</span><button class="side-close" id="side-close" type="button" aria-label="关闭导航">✕</button></div>
    <nav>
      <div class="side-group">
        <div class="side-label">发现</div>
        <a class="side-link" href="#picks"><span class="side-ico" aria-hidden="true">✨</span><span class="side-name">编辑精选</span><span class="side-count">${featured.length}</span></a>
        <a class="side-link active" href="#browse" data-side-cat="all"><span class="side-ico" aria-hidden="true">🗂️</span><span class="side-name">全部应用</span><span class="side-count">${apps.length}</span></a>
      </div>
      <div class="side-group">
        <div class="side-label">按分类</div>
        ${sidebarCats}
      </div>
      <div class="side-group">
        <div class="side-label">关于</div>
        <a class="side-link" href="#contribute"><span class="side-ico" aria-hidden="true">🤝</span><span class="side-name">参与贡献</span></a>
        <a class="side-link" href="https://github.com/macappbox/openapps" target="_blank" rel="noopener"><span class="side-ico" aria-hidden="true">⭐</span><span class="side-name">GitHub 仓库</span><span class="side-count">↗</span></a>
      </div>
    </nav>
  </aside>

  <div class="content">
<section class="hero">
  <div class="hero-in">
    <span class="hero-eyebrow">仅收录开源应用 · 每日自动同步</span>
    <h1>发现好用的<br><em>开源 Mac 应用</em></h1>
    <p class="hero-lede">只收真正开源、装上就能用的 macOS 应用：窗口管理、终端、影音、AI、笔记与系统工具，按分类浏览，一键复制 Homebrew 安装命令。</p>
    <label class="hero-search" for="q-hero">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input type="search" id="q-hero" placeholder="搜索应用、简介、标签或语言…" autocomplete="off" aria-label="搜索应用">
      <span class="kbd" aria-hidden="true">/</span>
    </label>
    <div class="hero-actions">
      <a class="btn primary" href="#browse">浏览全部应用</a>
      <a class="btn" href="#picks">看看编辑精选</a>
      <a class="btn" href="#contribute">提交应用</a>
    </div>
    <div class="stats">${heroStats}</div>
  </div>
</section>

  <section class="block" id="picks">
    <div class="sec-head">
      <div>
        <p class="eyebrow">Editor's Picks</p>
        <h2>编辑精选 · 新 Mac 先装这些</h2>
        <p class="sec-desc">从 ${apps.length} 个应用里挑出的 ${featured.length} 个：上手快、维护活跃、体验到位，覆盖效率、开发、影音、AI、系统等全部 ${categories.length} 个分类。</p>
      </div>
      <a class="sec-link" href="#browse">查看全部 ${apps.length} 个 →</a>
    </div>
    <div class="picks">
      ${featuredHtml}
    </div>
  </section>

  <section class="block" id="categories">
    <div class="sec-head">
      <div>
        <p class="eyebrow">Categories</p>
        <h2>按分类浏览</h2>
        <p class="sec-desc">按使用场景整理的 ${categories.length} 个分类、${subTotal} 个二级分类，点击分类或细分标签直接查看对应应用。</p>
      </div>
    </div>
    <div class="cat-grid">
      ${categoryTiles}
    </div>
  </section>

  <section class="block" id="browse">
    <div class="sec-head">
      <div>
        <p class="eyebrow">All Apps</p>
        <h2>全部应用</h2>
        <p class="sec-desc">共 ${apps.length} 个开源应用，按 ${categories.length} 个分类、${subTotal} 个二级分类整理，数据每日从 GitHub 同步。点击安装命令即可复制。</p>
      </div>
    </div>
  </section>

  <div class="toolbar" role="search">
    <div class="toolbar-row">
      <label class="search-mini" for="q">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input type="search" id="q" placeholder="搜索应用…" autocomplete="off" aria-label="搜索应用">
      </label>
      <select id="sort" aria-label="排序方式">
        <option value="stars">按 Star 排序</option>
        <option value="recent">按最近提交排序</option>
        <option value="name">按名称排序</option>
      </select>
      <label class="toggle"><input type="checkbox" id="brew-only"> 可用 Homebrew 安装</label>
      <label class="toggle"><input type="checkbox" id="native-only"> 仅原生应用</label>
      <label class="toggle"><input type="checkbox" id="active-only"> 仅活跃维护</label>
      <span class="toolbar-end"><span class="count" id="count" role="status" aria-live="polite"></span><button class="clear-btn" id="clear" type="button" hidden>清除筛选</button></span>
    </div>
    <div class="toolbar-row">
      <div class="chips" id="chips" role="group" aria-label="按分类筛选"></div>
    </div>
    <div class="toolbar-row" id="sub-row" hidden>
      <span class="sub-label" id="sub-label">二级分类</span>
      <div class="chips" id="subchips" role="group" aria-label="按二级分类筛选"></div>
    </div>
  </div>

  <div id="list"></div>
  <div class="empty" id="empty" hidden>没有匹配的应用，换个关键词或清除筛选试试。</div>

  <section class="contribute" id="contribute">
    <div>
      <p class="eyebrow">Contribute</p>
      <h2>发现了好用的开源 Mac 应用？</h2>
      <p>OpenApps 的数据全部维护在一份 JSON 里，任何人都可以提交应用或修正信息。合入后网页、README 与安装命令会自动生成。</p>
      <a class="btn primary" href="https://github.com/macappbox/openapps/issues/new?template=submit-app.yml" target="_blank" rel="noopener">提交应用</a>
      <a class="btn" href="https://github.com/macappbox/openapps/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener">贡献指南</a>
    </div>
    <ol class="steps">
      <li><span class="step-n">1</span><span>提 Issue：用「提交应用」模板填仓库地址、名称、分类和一句简介。</span></li>
      <li><span class="step-n">2</span><span>或提 PR：在 <code>data/apps.json</code> 追加一条记录，运行 <code>npm run build</code>。</span></li>
      <li><span class="step-n">3</span><span>剩下交给自动化：PR 自动校验，每日同步 Star、许可证与最近提交。</span></li>
    </ol>
  </section>
  </div>
</div>
<div class="scrim" id="scrim"></div>

<footer>
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <a class="brand" href="#top"><span class="brand-mark" aria-hidden="true">🍎</span>OpenApps</a>
        <p>只收录真正开源、带上就能用的 macOS 应用。所有数据以 <a href="https://github.com/macappbox/openapps/blob/main/data/apps.json" target="_blank" rel="noopener">data/apps.json</a> 为准，许可证以各项目仓库为准。</p>
      </div>
      <div class="foot-links">
        <a href="#picks">编辑精选</a>
        <a href="#categories">按分类浏览</a>
        <a href="#browse">全部应用</a>
        <a href="#contribute">参与贡献</a>
        <a href="https://github.com/macappbox/openapps" target="_blank" rel="noopener">GitHub 仓库</a>
        <a href="https://github.com/macappbox/openapps/issues/new?template=submit-app.yml" target="_blank" rel="noopener">提交应用</a>
      </div>
    </div>
    <div class="foot-bottom">
      <span>共 ${apps.length} 个应用 · ${categories.length} 个分类 · ${brewCount} 个可用 Homebrew 安装 · 数据同步于 ${syncDate}</span>
      <span>维护者：<a href="https://www.macappbox.com" target="_blank" rel="noopener">www.macappbox.com</a></span>
    </div>
  </div>
</footer>
<div class="toast" id="toast" role="status" aria-live="polite">已复制安装命令</div>
<script id="data" type="application/json">__DATA__</script>
<script>
(function () {
  var DATA = JSON.parse(document.getElementById('data').textContent);
  var catMap = {};
  DATA.categories.forEach(function (c) { catMap[c.id] = c; });
  var subMap = {};
  DATA.categories.forEach(function (c) {
    (c.children || []).forEach(function (s) { subMap[c.id + '/' + s.id] = s; });
  });
  var NATIVE = { 'Swift': 1, 'Objective-C': 1, 'Objective-C++': 1, 'C': 1, 'C++': 1 };
  var state = { q: '', cat: 'all', sub: 'all', sort: 'stars', brew: false, native: false, active: false };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var fmtStars = function (n) { return n == null ? '—' : n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'k' : String(n); };
  var initial = DATA.apps.slice();
  var byName = {};
  initial.forEach(function (a) { byName[a.name] = a; });

  /* ---------- 主题 ---------- */
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('openapps-theme'); } catch (e) {}
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    var btn = $('theme');
    btn.textContent = t === 'dark' ? '☀️' : '🌙';
    btn.setAttribute('aria-label', t === 'dark' ? '切换到浅色主题' : '切换到深色主题');
  }
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));
  $('theme').addEventListener('click', function () {
    var t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(t);
    try { localStorage.setItem('openapps-theme', t); } catch (e) {}
  });

  /* ---------- URL 状态 ---------- */
  function syncUrl() {
    try {
      var p = new URLSearchParams();
      if (state.q.trim()) p.set('q', state.q.trim());
      if (state.cat !== 'all') p.set('cat', state.cat);
      if (state.sub !== 'all') p.set('sub', state.sub);
      if (state.sort !== 'stars') p.set('sort', state.sort);
      if (state.brew) p.set('brew', '1');
      if (state.native) p.set('native', '1');
      if (state.active) p.set('active', '1');
      var s = p.toString();
      history.replaceState(null, '', s ? '?' + s + location.hash : location.pathname + location.hash);
    } catch (e) {}
  }
  try {
    var sp = new URLSearchParams(location.search);
    if (sp.get('q')) state.q = sp.get('q');
    if (sp.get('cat') && catMap[sp.get('cat')]) {
      state.cat = sp.get('cat');
      var ssub = sp.get('sub');
      if (ssub && subMap[state.cat + '/' + ssub]) state.sub = ssub;
    }
    if (['stars', 'name', 'recent'].indexOf(sp.get('sort')) >= 0) state.sort = sp.get('sort');
    state.brew = sp.get('brew') === '1';
    state.native = sp.get('native') === '1';
    state.active = sp.get('active') === '1';
  } catch (e) {}

  function updateSide() {
    document.querySelectorAll('[data-side-cat]').forEach(function (el) {
      var catId = el.getAttribute('data-side-cat');
      var exact = state.cat === catId && (catId === 'all' || state.sub === 'all');
      var parent = catId !== 'all' && state.cat === catId && state.sub !== 'all';
      el.classList.toggle('active', exact);
      el.classList.toggle('parent', parent);
      if (exact) el.setAttribute('aria-current', 'true'); else el.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-side-sub]').forEach(function (el) {
      var inCat = el.getAttribute('data-side-in');
      var on = state.cat === inCat && state.sub === el.getAttribute('data-side-sub');
      el.classList.toggle('active', on);
      if (on) el.setAttribute('aria-current', 'true'); else el.removeAttribute('aria-current');
    });
  }
  function openGroup(catId) {
    var group = document.querySelector('.side-cat[data-side-group="' + catId + '"]');
    if (!group) return;
    group.classList.add('open');
    var t = group.querySelector('.side-toggle');
    if (t) t.setAttribute('aria-expanded', 'true');
  }
  if (state.cat !== 'all') openGroup(state.cat);

  /* ---------- 左侧导航（移动端抽屉） ---------- */
  var sidebar = $('sidebar'), scrim = $('scrim'), menuBtn = $('menu');
  function openNav(open) {
    if (!sidebar) return;
    sidebar.classList.toggle('open', open);
    scrim.classList.toggle('show', open);
    document.body.classList.toggle('nav-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', function () { openNav(!sidebar.classList.contains('open')); });
  $('side-close').addEventListener('click', function () { openNav(false); });
  scrim.addEventListener('click', function () { openNav(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) openNav(false);
  });
  document.querySelectorAll('.sidebar a').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (el.hasAttribute('data-side-sub')) {
        e.preventDefault();
        setCat(el.getAttribute('data-side-in'), { sub: el.getAttribute('data-side-sub'), scroll: true });
      } else if (el.hasAttribute('data-side-cat')) {
        e.preventDefault();
        setCat(el.getAttribute('data-side-cat'), { scroll: true });
      }
      openNav(false);
    });
  });
  document.querySelectorAll('.side-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var group = btn.closest('.side-cat');
      if (!group) return;
      var open = !group.classList.contains('open');
      group.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  /* ---------- 分类 chips ---------- */
  function renderChips() {
    var html = '<button class="chip' + (state.cat === 'all' ? ' active' : '') + '" type="button" data-cat="all" aria-pressed="' + (state.cat === 'all') + '">全部<span class="n">' + DATA.total + '</span></button>';
    html += DATA.categories.map(function (c) {
      var on = state.cat === c.id;
      return '<button class="chip' + (on ? ' active' : '') + '" type="button" data-cat="' + c.id + '" aria-pressed="' + on + '">' + c.icon + ' ' + esc(c.name) + '<span class="n">' + c.count + '</span></button>';
    }).join('');
    $('chips').innerHTML = html;

    var row = $('sub-row'), subBox = $('subchips');
    if (state.cat === 'all') {
      row.hidden = true;
      subBox.innerHTML = '';
      return;
    }
    var cat = catMap[state.cat];
    row.hidden = false;
    $('sub-label').textContent = cat.icon + ' ' + cat.name + ' · 二级分类';
    var subHtml = '<button class="chip mini' + (state.sub === 'all' ? ' active' : '') + '" type="button" data-sub="all" aria-pressed="' + (state.sub === 'all') + '">全部<span class="n">' + cat.count + '</span></button>';
    subHtml += (cat.children || []).map(function (s) {
      var on = state.sub === s.id;
      return '<button class="chip mini' + (on ? ' active' : '') + '" type="button" data-sub="' + s.id + '" aria-pressed="' + on + '">' + esc(s.name) + '<span class="n">' + s.count + '</span></button>';
    }).join('');
    subBox.innerHTML = subHtml;
  }

  /* ---------- 卡片 ---------- */
  function card(a) {
    var cat = catMap[a.category] || {};
    var sub = subMap[a.category + '/' + a.subcategory] || {};
    var color = cat.color || '#2563eb';
    var m = a.name.match(/[A-Za-z0-9\\u4e00-\\u9fa5]/);
    var letter = m ? m[0].toUpperCase() : '?';
    var html = '<article class="card" style="--c:' + color + '">';
    html += '<div class="card-head"><div class="tile" aria-hidden="true">' + esc(letter) + '</div><div class="card-titles"><h3><a href="' + a.url + '" target="_blank" rel="nofollow noopener">' + esc(a.name) + '</a>';
    if (a.homepage) html += '<a class="home-link" href="' + esc(a.homepage) + '" target="_blank" rel="nofollow noopener">官网↗</a>';
    html += '</h3><div class="sub">' + cat.icon + ' ' + esc(cat.name) + (sub.name ? ' · ' + esc(sub.name) : '') + (a.language ? ' · ' + esc(a.language) : '') + '</div></div></div>';
    html += '<p class="desc">' + esc(a.description) + '</p>';
    var badges = [];
    if (a.license) badges.push('<span class="badge">' + esc(a.license) + '</span>');
    if (a.featured) badges.push('<span class="badge pick">编辑精选</span>');
    if (a.archived) badges.push('<span class="badge danger">已归档</span>');
    else if (a.stale) badges.push('<span class="badge warn">维护停滞</span>');
    a.tags.slice(0, 3).forEach(function (t) { badges.push('<span class="tag">' + esc(t) + '</span>'); });
    if (badges.length) html += '<div class="badges">' + badges.join('') + '</div>';
    html += '<div class="meta"><span class="star">★ ' + fmtStars(a.stars) + '</span>';
    if (a.pushedAt) html += '<span>更新于 ' + esc(a.pushedAt) + '</span>';
    if (a.release) html += '<a href="' + esc(a.release.url) + '" target="_blank" rel="nofollow noopener" title="最新版本">' + esc(a.release.tag) + '</a>';
    html += '</div>';
    if (a.install) html += '<button class="brew" type="button" data-brew="' + esc(a.install) + '" title="点击复制安装命令"><code>' + esc(a.install) + '</code><span>复制</span></button>';
    html += '</article>';
    return html;
  }

  function matches(a, q) {
    var sub = subMap[a.category + '/' + a.subcategory] || {};
    var hay = (a.name + ' ' + a.repo + ' ' + a.description + ' ' + (a.language || '') + ' ' + (a.license || '') + ' ' + (sub.name || '') + ' ' + a.tags.join(' ')).toLowerCase();
    return q.split(/\\s+/).every(function (t) { return hay.indexOf(t) >= 0; });
  }

  var lastRendered = [];
  function render() {
    var q = state.q.trim().toLowerCase();
    var list = initial.filter(function (a) {
      if (state.cat !== 'all' && a.category !== state.cat) return false;
      if (state.sub !== 'all' && a.subcategory !== state.sub) return false;
      if (state.brew && !a.install) return false;
      if (state.native && !NATIVE[a.language]) return false;
      if (state.active && (a.archived || a.stale)) return false;
      return !q || matches(a, q);
    });
    list.sort(function (a, b) {
      if (state.sort === 'name') return a.name.localeCompare(b.name, 'zh-CN');
      if (state.sort === 'recent') return (b.pushedAt || '').localeCompare(a.pushedAt || '');
      return (b.stars || 0) - (a.stars || 0);
    });
    lastRendered = list;

    var groups = DATA.categories.map(function (c) {
      var subs = (c.children || []).map(function (s) {
        return { s: s, apps: list.filter(function (a) { return a.category === c.id && a.subcategory === s.id; }) };
      }).filter(function (x) { return x.apps.length; });
      var total = subs.reduce(function (n, x) { return n + x.apps.length; }, 0);
      return { c: c, subs: subs, total: total };
    }).filter(function (g) { return g.total; });

    $('list').innerHTML = groups.map(function (g) {
      var blocks = g.subs.map(function (x) {
        return '<div class="sub-block"><div class="sub-head"><h3>' + esc(x.s.name) + '</h3><span class="num">' + x.apps.length + '</span><span class="sub-desc">' + esc(x.s.description) + '</span></div><div class="grid">' + x.apps.map(card).join('') + '</div></div>';
      }).join('');
      return '<section class="cat-block" id="cat-' + g.c.id + '"><div class="cat-block-head"><h2><span class="cat-ico" style="--c:' + g.c.color + '" aria-hidden="true">' + g.c.icon + '</span>' + esc(g.c.name) + '<span class="num">' + g.total + '</span></h2><p>' + esc(g.c.description) + '</p></div>' + blocks + '</section>';
    }).join('');
    $('empty').hidden = list.length > 0;

    var filtered = list.length !== DATA.total;
    $('count').innerHTML = filtered ? '筛选出 <b>' + list.length + '</b> / ' + DATA.total + ' 个应用' : '共 <b>' + DATA.total + '</b> 个应用';
    var dirty = Boolean(state.q.trim() || state.cat !== 'all' || state.sub !== 'all' || state.brew || state.native || state.active);
    $('clear').hidden = !dirty;
  }

  function setCat(cat, opts) {
    opts = opts || {};
    state.cat = cat;
    if (opts.sub && subMap[cat + '/' + opts.sub]) state.sub = opts.sub;
    else state.sub = 'all';
    if (cat !== 'all') openGroup(cat);
    renderChips();
    updateSide();
    render();
    syncUrl();
    if (opts.scroll) {
      var target = document.getElementById('browse');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function setSub(sub) {
    state.sub = sub && subMap[state.cat + '/' + sub] ? sub : 'all';
    renderChips();
    updateSide();
    render();
    syncUrl();
  }

  /* ---------- 事件 ---------- */
  function bindSearch(el) {
    el.addEventListener('input', function () {
      state.q = el.value;
      ['q', 'q-hero'].forEach(function (id) {
        var other = $(id);
        if (other && other !== el && other.value !== el.value) other.value = el.value;
      });
      render();
      syncUrl();
    });
  }
  bindSearch($('q'));
  bindSearch($('q-hero'));
  if (state.q) { $('q').value = state.q; $('q-hero').value = state.q; }
  $('sort').value = state.sort;
  $('brew-only').checked = state.brew;
  $('native-only').checked = state.native;
  $('active-only').checked = state.active;

  ['q', 'q-hero'].forEach(function (id) {
    $(id).addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.target.value = ''; e.target.dispatchEvent(new Event('input')); e.target.blur(); }
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    e.preventDefault();
    $('q-hero').focus();
    $('q-hero').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  $('sort').addEventListener('change', function (e) { state.sort = e.target.value; render(); syncUrl(); });
  $('brew-only').addEventListener('change', function (e) { state.brew = e.target.checked; render(); syncUrl(); });
  $('native-only').addEventListener('change', function (e) { state.native = e.target.checked; render(); syncUrl(); });
  $('active-only').addEventListener('change', function (e) { state.active = e.target.checked; render(); syncUrl(); });
  $('clear').addEventListener('click', function () {
    state.q = ''; state.cat = 'all'; state.sub = 'all'; state.brew = false; state.native = false; state.active = false;
    $('q').value = ''; $('q-hero').value = '';
    $('brew-only').checked = false; $('native-only').checked = false; $('active-only').checked = false;
    renderChips(); updateSide(); render(); syncUrl();
  });
  $('chips').addEventListener('click', function (e) {
    var btn = e.target.closest('.chip');
    if (!btn) return;
    setCat(btn.getAttribute('data-cat'));
  });
  $('subchips').addEventListener('click', function (e) {
    var btn = e.target.closest('.chip');
    if (!btn) return;
    setSub(btn.getAttribute('data-sub'));
  });

  document.querySelectorAll('[data-pick-cat]').forEach(function (el) {
    el.addEventListener('click', function () {
      setCat(el.getAttribute('data-pick-cat'), { sub: el.getAttribute('data-pick-sub'), scroll: true });
    });
  });

  var toast = $('toast');
  var toastTimer = null;
  function showToast(text) {
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 1500);
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('.brew');
    if (!el) return;
    var cmd = el.getAttribute('data-brew');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cmd).then(function () { showToast('已复制：' + cmd); }, function () { fallbackCopy(cmd); });
    } else { fallbackCopy(cmd); }
  });
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast('已复制：' + text); } catch (e) { showToast('复制失败，请手动复制'); }
    document.body.removeChild(ta);
  }

  renderChips();
  updateSide();
  render();
})();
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
