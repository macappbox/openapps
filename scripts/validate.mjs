#!/usr/bin/env node
/** 校验 data/ 下的数据是否合法，CI 与本地都会跑。 */
import { loadData, mergeApps } from './lib.mjs';

const { apps, categories, meta, errors } = await loadData();

if (errors.length) {
  console.error(`✗ 发现 ${errors.length} 个问题：\n` + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

const merged = mergeApps(apps, meta);
const stale = merged.filter((a) => !meta[a.repo.toLowerCase()]).map((a) => a.repo);
const archived = merged.filter((a) => a.archived).map((a) => a.repo);
const noLicense = merged.filter((a) => !a.license).map((a) => a.repo);
const staleList = merged.filter((a) => a.stale).map((a) => a.repo);

const subTotal = categories.reduce((n, c) => n + (c.children?.length ?? 0), 0);
console.log(`✓ 数据校验通过：${apps.length} 个应用 / ${categories.length} 个分类 / ${subTotal} 个二级分类`);
if (stale.length) console.warn(`⚠ 以下仓库缺少元数据，运行 npm run sync 补齐：${stale.join(', ')}`);
if (archived.length) console.warn(`⚠ 以下仓库已归档（archived）：${archived.join(', ')}`);
if (staleList.length) console.warn(`⚠ 以下仓库超过一年没有提交：${staleList.join(', ')}`);
if (noLicense.length) console.warn(`⚠ 以下仓库未识别出标准开源许可证：${noLicense.join(', ')}`);
