const { readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");
const { skillCatalog, getSkillLinks, getSkillMetric, getSkillCover, getSkillName } = require("./catalog.js");

const { categories, checkedOn, repositories, tags } = skillCatalog;
const categoryOrder = new Map(categories.map((category, index) => [category.id, index]));
const skills = [...skillCatalog.skills].sort((a, b) => categoryOrder.get(a.category) - categoryOrder.get(b.category));
const categoriesById = new Map(categories.map(category => [category.id, category]));
const catalogDirectory = join(__dirname, "..");

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
}

function renderCover(skill) {
  const cover = getSkillCover(skill, repositories);
  const { repo } = repositories[skill.repo];
  const alt = cover.alt ?? `${repo} 的預覽圖`;
  return `<img class="card-cover card-cover-${cover.fit}" src="${cover.src}" width="${cover.width}" height="${cover.height}" alt="${escapeHtml(alt)}" loading="lazy">`;
}

function renderCard(skill) {
  const category = categoriesById.get(skill.category);
  const { owner, repo } = repositories[skill.repo];
  const { source } = getSkillLinks(skill, repositories);
  return `          <article class="skill-card" data-skill-id="${skill.id}" data-category="${skill.category}">
            <div class="card-media">${renderCover(skill)}</div>
            <div class="card-body">
              <p class="skill-category">${category.label}<span class="card-tag card-tag-${skill.tag}">${tags[skill.tag]}</span></p>
              <h3 class="skill-title">${escapeHtml(skill.title)}</h3>
              <p class="skill-repo">${repo}</p>
              <p class="skill-name">Skill：${escapeHtml(getSkillName(skill))}</p>
              <p class="skill-description">${escapeHtml(skill.description)}</p>
              <div class="card-footer">
                <p class="skill-origin">${escapeHtml(owner)} <span>${getSkillMetric(skill, repositories)}</span></p>
                <a class="card-open text-link" href="${source}" aria-label="查看 ${repo} 的 ${escapeHtml(getSkillName(skill))} 詳細資訊">查看詳情 <span data-icon="arrow-up-right"></span></a>
              </div>
            </div>
          </article>`;
}

function renderTable(category) {
  const rows = skills.filter(skill => skill.category === category.id).map(skill => {
    const { source, reference, install } = getSkillLinks(skill, repositories);
    const { owner, repo, license } = repositories[skill.repo];
    const signal = skill.signal ? ` · ${skill.signal}` : "";
    return `| **${tags[skill.tag]}** | [\`${repo}\`](${source})<br>Skill：${getSkillName(skill)}<br>${owner}${signal} · ${license} | ${skill.description} | ${skill.audience} | \`${install}\` | [${getSkillMetric(skill, repositories)}](${reference.url}) |`;
  });
  return [
    `## ${category.label}`,
    "",
    "| 標籤 | 原作者 repo 與 Skill | 用途 | 適合誰 | 怎麼裝 | 熱度與來源 |",
    "| --- | --- | --- | --- | --- | ---: |",
    ...rows,
  ].join("\n");
}

const indexPath = join(catalogDirectory, "index.html");
const index = readFileSync(indexPath, "utf8");
const replaceSection = (marker, replacement) => {
  const start = `<!-- ${marker}:start -->`;
  const end = `<!-- ${marker}:end -->`;
  return current => {
    const left = current.indexOf(start);
    const right = current.indexOf(end, left);
    if (left < 0 || right < 0) throw new Error(`Cannot locate ${marker} in index.html`);
    return current.slice(0, left + start.length) + replacement + current.slice(right);
  };
};
const withCards = replaceSection("catalog", "\n" + skills.map(renderCard).join("\n") + "\n          ");
const withMetadata = replaceSection("catalog-metadata",
  `${skills.length} 項 · ${categories.length} 個領域 · 查核於 <time datetime="${checkedOn}">${checkedOn}</time>`);
writeFileSync(indexPath, withMetadata(withCards(index)));

const intro = `# 2026 Agent Skills 精選

> 查核日期 ${checkedOn}（台灣時間）。有縮圖、搜尋和分類的版本見 [Agent Skills 工具總覽](index.html)。

這份選集整理 ${skills.length} 個公開的 Agent Skills，分成 ${categories.length} 個領域。候選來自三處：[skills.sh 熱門榜](https://www.skills.sh/)、[晴晴子頻道](https://youtube.com/@qingqingwang-d4n)介紹的 GitHub Skill、[colaskill 精選](https://colaskill.com/zh/)。只收 repo 存在、找得到 \`SKILL.md\`、用途說得清楚的項目。

- **標籤**：必裝＝多數人都用得到；實用＝特定工作立刻省時間；特別＝別處少見的玩法。
- **連結**：名稱連到作者原始 \`SKILL.md\`（或 Skill 資料夾）的固定 commit。熱度欄是 skills.sh 安裝量或 GitHub 星數，連到來源頁或介紹影片。
- **安裝**：指令用 [Vercel Skills CLI](https://github.com/vercel-labs/skills)（需要 Node.js 22.20+）。只寫 \`owner/repo\` 的是合集，執行後再勾要裝的 Skill。

星數與安裝量只代表熱度。挑選時先看任務和它要的權限。`;

const safety = `## 試用前先確認

1. 確認作者和準備使用的版本，連同腳本、附檔、依賴與引用資源一起閱讀。
2. 釐清要讀寫哪些檔案、會連哪些服務、是否需要帳號、金鑰或資料上傳。
3. 用虛構、公開或去識別資料試跑。限制權限，先驗收成果，再決定是否保存或部署。

本頁查核的是來源與公開說明。請對自己要使用的版本和執行環境完成安裝前檢查。[來源與權限檢查](trust-levels.md) · [完整選用流程](workflow.md) · [OWASP 第三方 Agent Skills 指引](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html#10-third-party-agent-skills)`;

writeFileSync(join(catalogDirectory, "catalog.md"), [intro, ...categories.map(renderTable), safety].join("\n\n") + "\n");
