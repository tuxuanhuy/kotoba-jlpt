const levels = [
  { id: "N5", label: "Sơ cấp", note: "SƠ CẤP · CƠ BẢN" },
  { id: "N4", label: "Cơ bản", note: "CƠ BẢN · SƠ TRUNG CẤP" },
  { id: "N3", label: "Trung cấp", note: "TRUNG CẤP" },
  { id: "N2", label: "Trên trung cấp", note: "TRÊN TRUNG CẤP" },
  { id: "N1", label: "Cao cấp", note: "CAO CẤP" },
];
const pageSize = 24;
const elements = {
  levels: document.querySelector("#level-list"),
  title: document.querySelector("#level-title"),
  kicker: document.querySelector("#level-kicker"),
  count: document.querySelector("#word-count"),
  search: document.querySelector("#search-input"),
  summary: document.querySelector("#results-summary"),
  list: document.querySelector("#word-list"),
  empty: document.querySelector("#empty-state"),
  error: document.querySelector("#error-state"),
  pagination: document.querySelector("#pagination"),
  retry: document.querySelector("#retry-button"),
  themeToggle: document.querySelector("#theme-toggle"),
  backToTop: document.querySelector("#back-to-top"),
  languageVi: document.querySelector("#language-vi"),
  languageEn: document.querySelector("#language-en"),
  languageStatus: document.querySelector("#language-status"),
};
function readSavedLanguage() {
  try {
    return localStorage.getItem("kotoba-language") === "vi" ? "vi" : "en";
  } catch (error) {
    console.warn("Không thể đọc tùy chọn ngôn ngữ đã lưu.", error);
    return "en";
  }
}

const state = {
  level: "N5",
  words: [],
  query: "",
  page: 1,
  requestId: 0,
  language: readSavedLanguage(),
  vietnameseAvailable: false,
};
const themeQuery = window.matchMedia("(prefers-color-scheme: dark)");

function currentTheme() {
  return document.documentElement.dataset.theme || (themeQuery.matches ? "dark" : "light");
}

function updateThemeButton() {
  const dark = currentTheme() === "dark";
  elements.themeToggle.setAttribute("aria-pressed", String(dark));
  elements.themeToggle.setAttribute("aria-label", dark ? "Bật giao diện sáng" : "Bật giao diện tối");
  document.querySelector('meta[name="theme-color"]').content = dark ? "#121a17" : "#f6f7f3";
}

elements.themeToggle.addEventListener("click", () => {
  const theme = currentTheme() === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  updateThemeButton();
  try {
    localStorage.setItem("kotoba-theme", theme);
  } catch (error) {
    console.warn("Không thể lưu tùy chọn giao diện.", error);
  }
});

themeQuery.addEventListener("change", () => {
  if (!document.documentElement.dataset.theme) updateThemeButton();
});
updateThemeButton();

function updateBackToTop() {
  const visible = window.scrollY > 500;
  elements.backToTop.classList.toggle("is-visible", visible);
  elements.backToTop.setAttribute("aria-hidden", String(!visible));
  elements.backToTop.tabIndex = visible ? 0 : -1;
}

let scrollUpdateScheduled = false;
window.addEventListener("scroll", () => {
  if (scrollUpdateScheduled) return;
  scrollUpdateScheduled = true;
  window.requestAnimationFrame(() => {
    updateBackToTop();
    scrollUpdateScheduled = false;
  });
}, { passive: true });

elements.backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});
updateBackToTop();

function renderLanguageControls() {
  const examples = state.words.flatMap((word) => word.examples ?? []);
  const translatedCount = examples.filter((example) => typeof example.vi === "string" && example.vi.trim()).length;
  state.vietnameseAvailable = examples.length > 0 && translatedCount === examples.length;
  const showingVietnamese = state.language === "vi" && state.vietnameseAvailable;
  elements.languageVi.disabled = !state.vietnameseAvailable;
  elements.languageVi.setAttribute("aria-pressed", String(showingVietnamese));
  elements.languageEn.setAttribute("aria-pressed", String(!showingVietnamese));
  elements.languageStatus.hidden = !state.words.length || state.vietnameseAvailable;
  elements.languageStatus.textContent = elements.languageStatus.hidden
    ? ""
    : `Bản dịch tiếng Việt của ${state.level}: ${translatedCount}/${examples.length} câu; câu ví dụ hiển thị bằng tiếng Anh cho đến khi hoàn tất.`;
}

function selectLanguage(language) {
  if (language === "vi" && !state.vietnameseAvailable) return;
  state.language = language;
  try {
    localStorage.setItem("kotoba-language", language);
  } catch (error) {
    console.warn("Không thể lưu tùy chọn ngôn ngữ.", error);
  }
  renderLanguageControls();
  if (state.words.length) renderWords();
}

elements.languageVi.addEventListener("click", () => selectLanguage("vi"));
elements.languageEn.addEventListener("click", () => selectLanguage("en"));
renderLanguageControls();

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderLevels() {
  elements.levels.replaceChildren(...levels.map((level) => {
    const button = makeElement("button", "level-button");
    button.type = "button";
    button.setAttribute("aria-current", String(level.id === state.level));
    button.setAttribute("aria-label", `${level.id}, ${level.label}`);
    const main = makeElement("span", "level-main");
    const name = makeElement("span");
    name.append(makeElement("span", "level-number", level.id), makeElement("span", "level-name", level.label));
    main.append(name);
    button.append(main, makeElement("span", "level-count", `${levelCounts[level.id].toLocaleString("vi-VN")} từ`));
    button.addEventListener("click", () => selectLevel(level.id));
    return button;
  }));
}

const levelCounts = { N5: 674, N4: 630, N3: 1658, N2: 1776, N1: 3070 };

function selectLevel(level) {
  if (state.level === level) return;
  state.level = level;
  state.page = 1;
  state.words = [];
  renderLevels();
  loadLevel();
}

async function loadLevel() {
  const requestId = ++state.requestId;
  elements.error.hidden = true;
  elements.empty.hidden = true;
  renderLanguageControls();
  if (!state.words.length && state.language === "vi") {
    elements.languageStatus.hidden = true;
  }
  const loading = makeElement("div", "loading-state");
  loading.setAttribute("role", "status");
  loading.setAttribute("aria-live", "polite");
  loading.append(makeElement("span", "loading-spinner"), makeElement("span", "", "Đang tải từ vựng..."));
  loading.firstElementChild.setAttribute("aria-hidden", "true");
  elements.list.setAttribute("aria-busy", "true");
  elements.list.replaceChildren(loading);
  elements.pagination.replaceChildren();
  elements.summary.textContent = "";
  elements.title.textContent = `Từ vựng ${state.level}`;
  elements.kicker.textContent = levels.find((level) => level.id === state.level).note;
  elements.count.textContent = `${levelCounts[state.level].toLocaleString("vi-VN")} từ`;

  try {
    const response = await fetch(`./data/${state.level.toLowerCase()}.json`);
    if (!response.ok) throw new Error(`Tải dữ liệu ${state.level} thất bại (${response.status}).`);
    const words = await response.json();
    if (!Array.isArray(words)) throw new Error(`Dữ liệu ${state.level} không đúng định dạng.`);
    if (requestId !== state.requestId) return;
    state.words = words;
    renderLanguageControls();
    renderWords();
  } catch (error) {
    if (requestId !== state.requestId) return;
    console.error(error);
    elements.list.setAttribute("aria-busy", "false");
    elements.list.replaceChildren();
    elements.error.hidden = false;
    elements.count.textContent = "";
    elements.summary.textContent = "";
  }
}

function matchesSearch(word, query) {
  if (!query) return true;
  const searchable = [word.word, word.reading, word.romaji, ...word.meanings].join(" ").toLocaleLowerCase();
  return searchable.includes(query);
}

function renderFurigana(container, source) {
  const pattern = /\{([^|{}]+)\|([^{}]+)\}/g;
  let start = 0;
  for (const match of source.matchAll(pattern)) {
    container.append(document.createTextNode(source.slice(start, match.index)));
    const ruby = makeElement("ruby", "", match[1]);
    ruby.append(makeElement("rt", "", match[2]));
    container.append(ruby);
    start = match.index + match[0].length;
  }
  container.append(document.createTextNode(source.slice(start)));
}

function createWordCard(word, translationLanguage) {
  const card = makeElement("article", "word-card");
  const top = makeElement("div", "word-top");
  const heading = makeElement("div", "word-heading");
  const titleLine = makeElement("div", "word-title-line");
  titleLine.append(makeElement("span", "word-title", word.word), makeElement("span", "word-romaji", word.romaji ?? ""));
  heading.append(titleLine, makeElement("div", "word-reading", word.reading));
  top.append(heading, makeElement("span", "word-badge", word.level));
  const meanings = makeElement("p", "word-meanings", word.meanings.join(" · "));
  meanings.lang = "en";
  card.append(top, meanings);

  if (word.examples?.length) {
    const examples = makeElement("div", "examples");
    for (const item of word.examples) {
      const example = makeElement("div", "example");
      const japanese = makeElement("p", "example-ja");
      japanese.lang = "ja";
      if (item.furigana) renderFurigana(japanese, item.furigana);
      else japanese.textContent = item.ja;
      example.append(japanese);
      const translation = item[translationLanguage];
      if (translation) {
        const translationElement = makeElement("p", "example-translation", translation);
        translationElement.lang = translationLanguage;
        example.append(translationElement);
      }
      const citation = makeElement("a", "example-source", `Tatoeba #${item.tatoeba_id}`);
      citation.href = `https://tatoeba.org/sentences/show/${encodeURIComponent(item.tatoeba_id)}`;
      citation.target = "_blank";
      citation.rel = "noreferrer";
      example.append(citation);
      if (!item.furigana) example.append(makeElement("span", "furigana-note", "Phiên âm chưa có trong dữ liệu nguồn."));
      examples.append(example);
    }
    card.append(examples);
  } else card.append(makeElement("p", "no-examples", "Dữ liệu nguồn chưa có câu ví dụ cho từ này."));
  return card;
}

function renderPagination(totalPages) {
  elements.pagination.replaceChildren();
  if (totalPages <= 1) return;

  const previous = makeElement("button", "", "← Trước");
  previous.type = "button";
  previous.disabled = state.page === 1;
  previous.addEventListener("click", () => { state.page -= 1; renderWords(); });
  const next = makeElement("button", "", "Tiếp →");
  next.type = "button";
  next.disabled = state.page === totalPages;
  next.addEventListener("click", () => { state.page += 1; renderWords(); });
  elements.pagination.append(previous, makeElement("span", "page-indicator", `${state.page} / ${totalPages}`), next);
}

function renderWords() {
  const results = state.words.filter((word) => matchesSearch(word, state.query));
  const translationLanguage = state.language === "vi" && state.vietnameseAvailable ? "vi" : "en";
  const totalPages = Math.ceil(results.length / pageSize);
  state.page = Math.min(state.page, Math.max(totalPages, 1));
  const start = (state.page - 1) * pageSize;
  elements.list.setAttribute("aria-busy", "false");
  elements.list.replaceChildren(...results.slice(start, start + pageSize).map((word) => createWordCard(word, translationLanguage)));
  elements.empty.hidden = results.length !== 0;
  elements.summary.textContent = state.query
    ? `${results.length.toLocaleString("vi-VN")} kết quả phù hợp`
    : `Hiển thị ${Math.min(pageSize, results.length).toLocaleString("vi-VN")} trong ${results.length.toLocaleString("vi-VN")} từ`;
  renderPagination(totalPages);
}

elements.search.addEventListener("input", () => {
  state.query = elements.search.value.trim().toLocaleLowerCase();
  state.page = 1;
  if (state.words.length) renderWords();
});
elements.retry.addEventListener("click", loadLevel);
document.querySelector("#year").textContent = String(new Date().getFullYear());
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement !== elements.search) {
    event.preventDefault();
    elements.search.focus();
  }
  if (event.key === "Escape" && document.activeElement === elements.search) {
    elements.search.value = "";
    state.query = "";
    state.page = 1;
    renderWords();
    elements.search.blur();
  }
});

renderLevels();
loadLevel();
