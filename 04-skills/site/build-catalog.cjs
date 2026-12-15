const { readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");
const { skillCatalog, getSkillLinks } = require("./catalog.js");

const { categories, checkedOn, repositories, skills } = skillCatalog;
const categoriesById = new Map(categories.map(category => [category.id, category]));
const catalogDirectory = join(__dirname, "..");

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
}

function renderCard(skill) {
  const category = categoriesById.get(skill.category);
  const owner = repositories[skill.repo].owner;
  const { source } = getSkillLinks(skill, repositories);
  return `          <article class="skill-card" data-skill-id="${skill.id}" data-category="${skill.category}">
            <div class="card-top">
              <img class="card-thumb" src="site/thumbnails/${skill.id}.webp" width="224" height="224" alt="${escapeHtml(skill.imageAlt)}" loading="lazy">
              <div class="card-heading">
                <p class="skill-category">${category.label}</p>
                <h3 class="skill-title">${escapeHtml(skill.title)}</h3>
                <p class="skill-name">${skill.id}</p>
              </div>
            </div>
            <p class="skill-description">${escapeHtml(skill.description)}</p>
            <div class="card-footer">
              <p class="skill-origin">${escapeHtml(owner)} <span>${skill.installs}次安裝</span></p>
              <a class="card-open text-link" href="${source}" aria-label="查看 ${skill.id} 詳細資訊">查看詳情 <span data-icon="arrow-up-right"></span></a>
            </div>
          </article>`;
}

function renderTable(category) {
  const rows = skills.filter(skill => skill.category === category.id).map(skill => {
    const { source, popularity } = getSkillLinks(skill, repositories);
    const { owner } = repositories[skill.repo];
    const signal = skill.signal ? ` · ${skill.signal}` : "";
    return `| [\`${skill.id}\`](${source}) · ${owner}${signal} | ${skill.description} | ${skill.example} | [${skill.installs}](${popularity}) |`;
  });
  return [
    `## ${category.label}`,
    "",
    "| 原始 Skill 與維護者 | 能做什麼 | 適用情境 | skills.sh 安裝量 |",
    "| --- | --- | --- | ---: |",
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
  `${skills.length} 項 · skills.sh 安裝量快照 · <time datetime="${checkedOn}">${checkedOn}</time>`);
writeFileSync(indexPath, withMetadata(withCards(index)));

const intro = `# 2026 熱門 Agent Skills

> 查核日期 ${checkedOn}（台灣時間）。有縮圖、搜尋和分類的版本見 [Agent Skills 工具總覽](index.html)。

這份選集整理 ${skills.length} 個已公開的 Agent Skills，涵蓋網站、圖片、影音、文件、數據與工作流程。候選來自 [skills.sh 熱門榜](https://www.skills.sh/)、[趨勢榜](https://www.skills.sh/trending)與維護者的公開目錄。表內名稱連到作者原始 \`SKILL.md\` 的固定 commit；安裝量連到各項訊號來源。標「官方工具」的是補充特定用途的官方 Skill。

安裝量是查核時看見的 skills.sh 約數。它反映該平台記錄的安裝活動，會隨時間變動。挑選時請先看任務和所需權限。`;

const safety = `## 試用前先確認

1. 確認作者和準備使用的版本，連同腳本、附檔、依賴與引用資源一起閱讀。
2. 釐清要讀寫哪些檔案、會連哪些服務、是否需要帳號、金鑰或資料上傳。
3. 用虛構、公開或去識別資料試跑。限制權限，先驗收成果，再決定是否保存或部署。

本頁查核的是來源與公開說明。請對自己要使用的版本和執行環境完成安裝前檢查。[來源與權限檢查](trust-levels.md) · [完整選用流程](workflow.md) · [OWASP 第三方 Agent Skills 指引](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html#10-third-party-agent-skills)`;

writeFileSync(join(catalogDirectory, "catalog.md"), [intro, ...categories.map(renderTable), safety].join("\n\n") + "\n");
