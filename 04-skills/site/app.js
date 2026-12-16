const search = document.querySelector("#skill-search");
const searchClear = document.querySelector("#search-clear");
const searchShortcut = document.querySelector("#search-shortcut");
const filters = document.querySelector("#category-filters");
const grid = document.querySelector("#skill-grid");
const count = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");
const filterTemplate = document.querySelector("#filter-template");
const detail = document.querySelector("#detail");
const promptBox = document.querySelector("#detail-prompt");
const copyStatus = document.querySelector("#copy-status");
const { categories, repositories, skills } = skillCatalog;
const categoryMap = new Map(categories.map(category => [category.id, category]));
const detailsById = new Map(skills.map(skill => [skill.id, skill]));
const navLinks = [...document.querySelectorAll(".main-nav a")];
let activeCategory = "all";

function normalizeSearch(text) {
  return text.normalize("NFKC").toLowerCase().trim();
}

const cards = [...grid.querySelectorAll("[data-skill-id]")].map(card => {
  const { skillId, category } = card.dataset;
  const skill = detailsById.get(skillId);
  const link = card.querySelector(".card-open");

  if (skill && typeof detail.showModal === "function") {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
      openDetail(skill);
      event.preventDefault();
    });
  }

  const text = normalizeSearch([skillId, card.textContent, skill?.keywords].join(" "));
  return { card, category, text };
});

function renderCatalog() {
  const terms = normalizeSearch(search.value).split(/\s+/).filter(Boolean);
  let matches = 0;
  for (const { card, category, text } of cards) {
    const inCategory = activeCategory === "all" || category === activeCategory;
    const visible = inCategory && terms.every(term => text.includes(term));
    card.hidden = !visible;
    if (visible) matches += 1;
  }

  for (const button of filters.children) {
    button.setAttribute("aria-pressed", String(button.dataset.category === activeCategory));
  }
  searchClear.hidden = search.value.length === 0;
  searchShortcut.hidden = !searchClear.hidden;
  emptyState.hidden = matches > 0;
  grid.hidden = matches === 0;
  count.textContent = matches === cards.length
    ? `${cards.length} 份 Skill`
    : `${matches} / ${cards.length} 份 Skill`;
}

function openDetail(skill) {
  const category = categoryMap.get(skill.category).label;
  document.querySelector("#detail-category").textContent = skill.signal ? `${category} · ${skill.signal}` : category;
  for (const field of ["title", "description", "id", "requirements", "review"]) {
    document.querySelector(`#detail-${field}`).textContent = skill[field];
  }
  document.querySelector("#detail-owner").textContent = repositories[skill.repo].owner;
  const links = getSkillLinks(skill, repositories);
  document.querySelector("#detail-source").href = links.source;
  document.querySelector("#detail-reference").href = links.popularity;
  promptBox.value = skill.example;
  copyStatus.textContent = "";
  detail.showModal();
  detail.scrollTop = 0;
}

function updateNavigation() {
  const active = navLinks.find(link => link.hash === location.hash) ?? navLinks[0];
  for (const link of navLinks) {
    if (link === active) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

for (const category of [{ id: "all", label: "全部", icon: "layout-grid" }, ...categories]) {
  const item = filterTemplate.content.cloneNode(true);
  const button = item.querySelector("button");
  button.dataset.category = category.id;
  item.querySelector(".filter-icon").dataset.icon = category.icon;
  item.querySelector(".filter-label").textContent = category.label;
  button.addEventListener("click", () => {
    activeCategory = category.id;
    renderCatalog();
  });
  filters.append(item);
}

search.addEventListener("input", renderCatalog);
searchClear.addEventListener("click", () => {
  search.value = "";
  search.focus();
  renderCatalog();
});
document.querySelector("#reset-filters").addEventListener("click", () => {
  activeCategory = "all";
  search.value = "";
  renderCatalog();
  search.focus();
});
document.querySelector("#detail-close").addEventListener("click", () => detail.close());

document.querySelector("#copy-prompt").addEventListener("click", async () => {
  const prompt = promptBox.value;
  try {
    await navigator.clipboard.writeText(prompt);
    if (detail.open && promptBox.value === prompt) {
      copyStatus.textContent = "已複製適用情境。";
    }
  } catch {
    if (detail.open && promptBox.value === prompt) {
      promptBox.focus();
      promptBox.select();
      copyStatus.textContent = "已選取適用情境，可手動複製。";
    }
  }
});

document.addEventListener("keydown", event => {
  const editing = event.target.closest?.("input, textarea, select, [contenteditable]");
  if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey &&
      !event.isComposing && !editing && !detail.open) {
    event.preventDefault();
    search.focus();
  }
});

window.addEventListener("hashchange", updateNavigation);
updateNavigation();
if (typeof renderIcons === "function") renderIcons(document);
renderCatalog();
document.querySelector("#search-box").hidden = false;
filters.hidden = false;
count.hidden = false;
document.querySelector("#catalog-help").hidden = true;
