import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DATA_DIR = path.join(ROOT, 'data');

export async function readJson(file) {
  return JSON.parse(await readFile(path.join(DATA_DIR, file), 'utf8'));
}

export async function writeJson(file, value) {
  const { writeFile } = await import('node:fs/promises');
  await writeFile(path.join(DATA_DIR, file), JSON.stringify(value, null, 2) + '\n', 'utf8');
}

/** 读取全部数据并做基础校验，返回 { categories, apps, meta, errors } */
export async function loadData() {
  const [{ categories }, apps, metaRaw] = await Promise.all([
    readJson('categories.json'),
    readJson('apps.json'),
    readJson('meta.json').catch(() => ({ repos: {} })),
  ]);
  const errors = validateData({ categories, apps });
  return { categories, apps, meta: metaRaw.repos ?? {}, generatedAt: metaRaw.generatedAt ?? null, errors };
}

export function validateData({ categories, apps }) {
  const errors = [];
  const fail = (i, msg) => errors.push(`apps[${i}]${apps[i]?.repo ? ` (${apps[i].repo})` : ''}: ${msg}`);

  if (!Array.isArray(apps)) return ['data/apps.json 必须是数组'];
  if (!Array.isArray(categories) || categories.length === 0) return ['data/categories.json 缺少 categories 数组'];

  const categoryIds = new Set(categories.map((c) => c.id));
  const subIdsByCategory = new Map();
  const seenSubIds = new Map();
  categories.forEach((c, ci) => {
    if (!c || typeof c !== 'object') return;
    if (!Array.isArray(c.children) || c.children.length === 0) {
      errors.push(`categories[${ci}] (${c.id ?? '?'}): 缺少二级分类 children 数组`);
      return;
    }
    const ids = new Set();
    c.children.forEach((sub, si) => {
      if (!sub || typeof sub !== 'object') return errors.push(`categories[${ci}].children[${si}]: 条目必须是对象`);
      if (typeof sub.id !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(sub.id)) {
        errors.push(`categories[${ci}].children[${si}]: id 必须是小写字母、数字与连字符`);
      } else {
        if (ids.has(sub.id)) errors.push(`categories[${ci}] (${c.id}): 二级分类 id "${sub.id}" 重复`);
        ids.add(sub.id);
        if (seenSubIds.has(sub.id)) {
          errors.push(`categories[${ci}] (${c.id}): 二级分类 id "${sub.id}" 与 ${seenSubIds.get(sub.id)} 重复，需全局唯一`);
        } else {
          seenSubIds.set(sub.id, c.id);
        }
      }
      if (typeof sub.name !== 'string' || !sub.name.trim()) errors.push(`categories[${ci}].children[${si}]: 缺少 name`);
      if (typeof sub.description !== 'string' || !sub.description.trim()) errors.push(`categories[${ci}].children[${si}]: 缺少 description`);
    });
    subIdsByCategory.set(c.id, ids);
  });
  const seenRepos = new Map();
  const seenNames = new Map();
  const usedSubs = new Set();
  const repoPattern = /^[\w.-]+\/[\w.-]+$/;

  apps.forEach((app, i) => {
    if (!app || typeof app !== 'object') return fail(i, '条目必须是对象');

    if (typeof app.name !== 'string' || !app.name.trim()) fail(i, '缺少 name');
    else if (app.name.length > 60) fail(i, 'name 过长（上限 60 字符）');

    if (typeof app.repo !== 'string' || !repoPattern.test(app.repo)) {
      fail(i, 'repo 必须形如 owner/name');
    } else {
      const key = app.repo.toLowerCase();
      if (seenRepos.has(key)) fail(i, `repo 与 apps[${seenRepos.get(key)}] 重复`);
      seenRepos.set(key, i);
    }

    if (typeof app.description !== 'string' || !app.description.trim()) fail(i, '缺少 description');
    else if (app.description.length > 200) fail(i, 'description 过长（上限 200 字符）');

    if (!categoryIds.has(app.category)) fail(i, `category "${app.category}" 未在 categories.json 中定义`);
    {
      const subIds = subIdsByCategory.get(app.category);
      if (typeof app.subcategory !== 'string' || !app.subcategory.trim()) {
        fail(i, '缺少 subcategory（二级分类 id）');
      } else if (subIds && !subIds.has(app.subcategory)) {
        fail(i, `subcategory "${app.subcategory}" 不在分类 "${app.category}" 的 children 中`);
      } else if (subIds) {
        usedSubs.add(`${app.category}/${app.subcategory}`);
      }
    }

    if (app.name) {
      const nameKey = app.name.toLowerCase();
      if (seenNames.has(nameKey)) fail(i, `name 与 apps[${seenNames.get(nameKey)}] 重复`);
      seenNames.set(nameKey, i);
    }

    if (app.tags !== undefined) {
      if (!Array.isArray(app.tags) || app.tags.some((t) => typeof t !== 'string' || !t.trim())) {
        fail(i, 'tags 必须是字符串数组');
      } else if (app.tags.length > 6) {
        fail(i, 'tags 最多 6 个');
      }
    }

    for (const field of ['homepage']) {
      if (app[field] !== undefined && !/^https:\/\//.test(app[field])) {
        fail(i, `${field} 必须是 https 链接`);
      }
    }

    for (const field of ['cask', 'formula']) {
      if (app[field] !== undefined && !/^[\w@./+-]+$/.test(app[field])) fail(i, `${field} 名称格式不合法`);
    }

    if (app.cask && app.formula) fail(i, 'cask 与 formula 只能填一个');

    if (app.featured !== undefined && typeof app.featured !== 'boolean') fail(i, 'featured 必须是布尔值');

    const unknown = Object.keys(app).filter(
      (k) => !['name', 'repo', 'category', 'subcategory', 'description', 'license', 'tags', 'homepage', 'cask', 'formula', 'featured'].includes(k),
    );
    if (unknown.length) fail(i, `存在未知字段：${unknown.join(', ')}`);

    if (app.license !== undefined && (typeof app.license !== 'string' || !app.license.trim())) {
      fail(i, 'license 必须是非空字符串（仅在 GitHub 无法识别许可证时才需要手填）');
    }
  });

  const seenCategoryIds = new Set();
  categories.forEach((c, i) => {
    if (!c.id || !c.name) errors.push(`categories[${i}]: 缺少 id 或 name`);
    if (seenCategoryIds.has(c.id)) errors.push(`categories[${i}]: id "${c.id}" 重复`);
    seenCategoryIds.add(c.id);
  });

  const usedCategories = new Set(apps.map((a) => a.category));
  categories.forEach((c) => {
    if (!usedCategories.has(c.id)) errors.push(`categories: "${c.id}" 分类下没有任何应用`);
    if (Array.isArray(c.children)) {
      c.children.forEach((sub) => {
        if (sub && sub.id && !usedSubs.has(`${c.id}/${sub.id}`)) {
          errors.push(`categories: "${c.id}" 的二级分类 "${sub.id}"（${sub.name ?? ''}）没有任何应用`);
        }
      });
    }
  });

  return errors;
}

/** 合并应用数据与自动同步的元数据 */
export function mergeApps(apps, meta) {
  const now = Date.now();
  const YEAR = 365 * 24 * 60 * 60 * 1000;
  return apps.map((app) => {
    const m = meta[app.repo.toLowerCase()] ?? {};
    const pushedAt = m.pushedAt ?? null;
    return {
      ...app,
      stars: m.stars ?? null,
      // 人工填写的 license 优先于 GitHub 自动识别的结果
      license: app.license ?? m.license ?? null,
      language: m.language ?? null,
      archived: m.archived ?? false,
      pushedAt,
      // 超过一年没有提交视为维护停滞
      stale: pushedAt ? now - new Date(pushedAt).getTime() > YEAR : false,
      lastRelease: m.lastRelease ?? null,
    };
  });
}

export function formatStars(n) {
  if (n === null || n === undefined) return '—';
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k`;
  return String(n);
}

export function escapeMd(text) {
  return String(text).replace(/\|/g, '\\|').replace(/\n/g, ' ');
}

export function repoUrl(repo) {
  return `https://github.com/${repo}`;
}

/** Homebrew 安装命令：cask 用 --cask，formula 直接安装 */
export function installCommand(app) {
  if (app.cask) return `brew install --cask ${app.cask}`;
  if (app.formula) return `brew install ${app.formula}`;
  return null;
}
