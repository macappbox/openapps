#!/usr/bin/env node
/**
 * 同步 GitHub 元数据（star 数、许可证、语言、最近提交、最新版本）到 data/meta.json。
 *
 * 用法：
 *   node scripts/sync-meta.mjs            # 需要 GITHUB_TOKEN（CI 中自动注入）
 *   node scripts/sync-meta.mjs --no-release   # 只用搜索接口，跳过逐仓库的 Release 查询
 *
 * 元数据是自动生成的，不要手改；人工维护的字段都在 data/apps.json 里。
 */
import { loadData, writeJson } from './lib.mjs';

const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
const SKIP_RELEASES = process.argv.includes('--no-release') || !TOKEN;
const BATCH_SIZE = 10;

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'macappbox-openapps-sync',
  'X-GitHub-Api-Version': '2022-11-28',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

async function gh(url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(url, { headers });
    if (res.status === 403 || res.status === 429) {
      const reset = Number(res.headers.get('x-ratelimit-reset') || 0) * 1000;
      const wait = Math.max(reset - Date.now(), 0) + 1000;
      if (wait > 0 && wait < 15 * 60 * 1000) {
        console.warn(`触发速率限制，${Math.ceil(wait / 1000)}s 后重试…`);
        await new Promise((r) => setTimeout(r, wait));
        continue;
      }
    }
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`GitHub API ${res.status}: ${url}`);
    return res.json();
  }
  throw new Error(`GitHub API 多次重试失败: ${url}`);
}

function chunk(list, size) {
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}

async function searchRepos(repos) {
  const q = repos.map((r) => `repo:${r}`).join(' ');
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&per_page=100`;
  const data = await gh(url);
  return data?.items ?? [];
}

async function fetchLatestRelease(repo) {
  const rel = await gh(`https://api.github.com/repos/${repo}/releases/latest`);
  if (!rel || !rel.tag_name) return null;
  return { tag: rel.tag_name, url: rel.html_url, publishedAt: rel.published_at };
}

const { apps, errors } = await loadData();
if (errors.length) {
  console.error('数据校验失败，先修复 data/apps.json：\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

const repos = apps.map((a) => a.repo);
const meta = {};
const missing = [];

for (const batch of chunk(repos, BATCH_SIZE)) {
  const items = await searchRepos(batch);
  const found = new Set();
  for (const item of items) {
    const key = item.full_name.toLowerCase();
    found.add(key);
    meta[key] = {
      stars: item.stargazers_count,
      license: item.license?.spdx_id && item.license.spdx_id !== 'NOASSERTION' ? item.license.spdx_id : null,
      language: item.language ?? null,
      archived: Boolean(item.archived),
      pushedAt: item.pushed_at ?? null,
      lastRelease: null,
    };
  }
  for (const repo of batch) if (!found.has(repo.toLowerCase())) missing.push(repo);
  console.log(`已同步 ${Object.keys(meta).length}/${repos.length}`);
}

if (!SKIP_RELEASES) {
  for (const repo of repos) {
    const key = repo.toLowerCase();
    if (!meta[key]) continue;
    try {
      meta[key].lastRelease = await fetchLatestRelease(repo);
    } catch (err) {
      console.warn(`获取 ${repo} 的最新 Release 失败：${err.message}`);
    }
  }
  console.log('已补充 Release 信息');
}

const sorted = Object.fromEntries(Object.keys(meta).sort().map((k) => [k, meta[k]]));
await writeJson('meta.json', {
  generatedAt: new Date().toISOString(),
  note: '此文件由 scripts/sync-meta.mjs 自动生成，请勿手工修改',
  repos: sorted,
});

if (missing.length) {
  console.error(`以下仓库在 GitHub 上找不到，请检查 data/apps.json：\n  - ${missing.join('\n  - ')}`);
  process.exit(1);
}

console.log(`完成：${Object.keys(sorted).length} 个仓库的元数据已写入 data/meta.json`);
