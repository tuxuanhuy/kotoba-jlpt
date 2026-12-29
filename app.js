const levels = [
  { id: "N5", label: "Sơ cấp", note: "SƠ CẤP · CƠ BẢN" },
  { id: "N4", label: "Cơ bản", note: "CƠ BẢN · SƠ TRUNG CẤP" },
  { id: "N3", label: "Trung cấp", note: "TRUNG CẤP" },
  { id: "N2", label: "Trên trung cấp", note: "TRÊN TRUNG CẤP" },
  { id: "N1", label: "Cao cấp", note: "CAO CẤP" },
];
const partOfSpeechLabels = {
  "adj-f": { en: "noun or verb used adjectivally", vi: "Danh từ hoặc động từ dùng như tính từ" },
  "adj-i": { en: "i-adjective", vi: "Tính từ đuôi い" },
  "adj-ix": { en: "special i-adjective", vi: "Tính từ đuôi い đặc biệt" },
  "adj-ku": { en: "archaic ku-adjective", vi: "Tính từ ku cổ" },
  "adj-na": { en: "na-adjective", vi: "Tính từ đuôi な" },
  "adj-nari": { en: "archaic nari-adjective", vi: "Tính từ nari cổ" },
  "adj-no": { en: "noun used adjectivally", vi: "Danh từ dùng như tính từ" },
  "adj-pn": { en: "pre-noun adjectival", vi: "Từ bổ nghĩa đứng trước danh từ" },
  "adj-t": { en: "taru-adjective", vi: "Tính từ taru" },
  adv: { en: "adverb", vi: "Trạng từ" },
  "adv-to": { en: "adverb taking と", vi: "Trạng từ đi với と" },
  aux: { en: "auxiliary", vi: "Từ phụ trợ" },
  "aux-adj": { en: "auxiliary adjective", vi: "Tính từ trợ động" },
  "aux-v": { en: "auxiliary verb", vi: "Trợ động từ" },
  conj: { en: "conjunction", vi: "Liên từ" },
  ctr: { en: "counter", vi: "Từ đếm" },
  exp: { en: "expression", vi: "Cụm từ / cách diễn đạt" },
  int: { en: "interjection", vi: "Thán từ" },
  n: { en: "noun", vi: "Danh từ" },
  "n-pref": { en: "noun used as a prefix", vi: "Danh từ dùng làm tiền tố" },
  "n-suf": { en: "noun used as a suffix", vi: "Danh từ dùng làm hậu tố" },
  num: { en: "numeric", vi: "Từ chỉ số" },
  pn: { en: "pronoun", vi: "Đại từ" },
  pref: { en: "prefix", vi: "Tiền tố" },
  prt: { en: "particle", vi: "Trợ từ" },
  suf: { en: "suffix", vi: "Hậu tố" },
  unc: { en: "unclassified", vi: "Chưa phân loại" },
  v1: { en: "ichidan verb", vi: "Động từ Ichidan (nhóm 1)" },
  "v1-s": { en: "special ichidan verb (くれる)", vi: "Động từ Ichidan đặc biệt (くれる)" },
  v5aru: { en: "special godan verb ending in ある", vi: "Động từ Godan đặc biệt đuôi ある" },
  v5b: { en: "godan verb ending in ぶ", vi: "Động từ Godan đuôi ぶ" },
  v5g: { en: "godan verb ending in ぐ", vi: "Động từ Godan đuôi ぐ" },
  v5k: { en: "godan verb ending in く", vi: "Động từ Godan đuôi く" },
  "v5k-s": { en: "special godan verb ending in く", vi: "Động từ Godan đặc biệt đuôi く" },
  v5m: { en: "godan verb ending in む", vi: "Động từ Godan đuôi む" },
  v5n: { en: "godan verb ending in ぬ", vi: "Động từ Godan đuôi ぬ" },
  v5r: { en: "godan verb ending in る", vi: "Động từ Godan đuôi る" },
  "v5r-i": { en: "irregular godan verb ending in る", vi: "Động từ Godan bất quy tắc đuôi る" },
  v5s: { en: "godan verb ending in す", vi: "Động từ Godan đuôi す" },
  v5t: { en: "godan verb ending in つ", vi: "Động từ Godan đuôi つ" },
  v5u: { en: "godan verb ending in う", vi: "Động từ Godan đuôi う" },
  "v5u-s": { en: "special godan verb ending in う", vi: "Động từ Godan đặc biệt đuôi う" },
  vi: { en: "intransitive verb", vi: "Nội động từ" },
  vk: { en: "irregular kuru verb", vi: "Động từ kuru (くる) bất quy tắc" },
  vs: { en: "suru verb", vi: "Động từ suru (する)" },
  "vs-i": { en: "suru verb (included)", vi: "Động từ suru (bao gồm する)" },
  "vs-s": { en: "special suru verb", vi: "Động từ suru đặc biệt" },
  vt: { en: "transitive verb", vi: "Ngoại động từ" },
  vz: { en: "zuru verb", vi: "Động từ zuru (ずる)" },
};
const miscLabels = {
  abbr: { en: "abbreviation", vi: "Viết tắt" },
  arch: { en: "archaic", vi: "Cổ" },
  chn: { en: "children's language", vi: "Ngôn ngữ trẻ em" },
  col: { en: "colloquial", vi: "Khẩu ngữ" },
  dated: { en: "dated", vi: "Lỗi thời" },
  derog: { en: "derogatory", vi: "Mang tính miệt thị" },
  euph: { en: "euphemistic", vi: "Nói giảm, nói tránh" },
  fam: { en: "familiar", vi: "Thân mật" },
  fem: { en: "female term", vi: "Cách nói của nữ giới" },
  form: { en: "formal", vi: "Trang trọng" },
  hist: { en: "historical", vi: "Thuộc lịch sử" },
  hon: { en: "honorific", vi: "Kính ngữ" },
  hum: { en: "humble", vi: "Khiêm nhường ngữ" },
  id: { en: "idiomatic", vi: "Cách nói thành ngữ" },
  joc: { en: "jocular", vi: "Đùa vui" },
  male: { en: "male term", vi: "Cách nói của nam giới" },
  "net-sl": { en: "Internet slang", vi: "Tiếng lóng trên mạng" },
  obs: { en: "obsolete", vi: "Không còn dùng" },
  "on-mim": { en: "onomatopoeic or mimetic", vi: "Từ tượng thanh / tượng hình" },
  poet: { en: "poetic", vi: "Thi ca" },
  pol: { en: "polite", vi: "Lịch sự" },
  rare: { en: "rare", vi: "Hiếm dùng" },
  sens: { en: "sensitive", vi: "Nhạy cảm" },
  sl: { en: "slang", vi: "Tiếng lóng" },
  uk: { en: "usually written in kana", vi: "Thường viết bằng kana" },
  yoji: { en: "four-character idiom", vi: "Thành ngữ bốn chữ" },
};
const elements = {
  levels: document.querySelector("#level-list"),
  title: document.querySelector("#level-title"),
  kicker: document.querySelector("#level-kicker"),
  count: document.querySelector("#word-count"),
  search: document.querySelector("#search-input"),
  summary: document.querySelector("#results-summary"),
  list: document.querySelector("#word-list"),
  randomWord: document.querySelector("#random-word-button"),
  empty: document.querySelector("#empty-state"),
  error: document.querySelector("#error-state"),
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
  selectedWord: null,
  remainingWords: [],
  loadController: null,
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
  const meanings = state.words.flatMap((word) => word.meanings ?? []);
  const senses = state.words.flatMap((word) => word.senses ?? []);
  const glosses = senses.flatMap((sense) => sense.glosses ?? []);
  const notes = senses.filter((sense) => sense.note);
  const translatedExamples = examples.filter((example) => isTranslation(example.en, example.vi)).length;
  const translatedMeanings = state.words.reduce(
    (total, word) => total + (Array.isArray(word.meanings_vi)
      ? word.meanings_vi.filter((value, index) => isTranslation(word.meanings[index], value)).length
      : 0),
    0,
  );
  const translatedGlosses = senses.reduce(
    (total, sense) => total + (Array.isArray(sense.glosses_vi)
      ? sense.glosses_vi.filter((value, index) => isTranslation(sense.glosses[index], value)).length
      : 0),
    0,
  );
  const translatedNotes = notes.filter((sense) => isTranslation(sense.note, sense.note_vi)).length;
  state.vietnameseAvailable = examples.length > 0
    && examples.every((example) => isTranslation(example.en, example.vi))
    && state.words.every((word) => hasAlignedTranslations(word.meanings, word.meanings_vi)
      && (word.senses ?? []).every((sense) => hasAlignedTranslations(sense.glosses, sense.glosses_vi)
        && (!sense.note || isTranslation(sense.note, sense.note_vi))));
  const showingVietnamese = state.language === "vi" && state.vietnameseAvailable;
  elements.languageVi.disabled = !state.vietnameseAvailable;
  elements.languageVi.setAttribute("aria-pressed", String(showingVietnamese));
  elements.languageEn.setAttribute("aria-pressed", String(!showingVietnamese));
  elements.languageStatus.hidden = !state.words.length || (state.vietnameseAvailable && !showingVietnamese);
  elements.languageStatus.textContent = elements.languageStatus.hidden
    ? ""
    : showingVietnamese
      ? "Bản dịch tiếng Việt được tạo bằng AI; nội dung gốc và giấy phép được nêu trong mục Nguồn & giấy phép."
      : `Bản dịch ${state.level}: ví dụ ${translatedExamples}/${examples.length} · nghĩa từ ${translatedMeanings}/${meanings.length} · nghĩa chi tiết ${translatedGlosses}/${glosses.length} · ghi chú ${translatedNotes}/${notes.length}. Nội dung hiển thị bằng tiếng Anh cho đến khi hoàn tất.`;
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

function hasText(value) {
  return typeof value === "string"
    && value.trim().length > 0
    && value.trim().toLocaleLowerCase() !== "không rõ nghĩa";
}

function isTranslation(source, translated) {
  if (!hasText(translated)) return false;
  const original = typeof source === "string" ? source.trim() : "";
  const result = translated.trim();
  return original !== result || !/\s/.test(original);
}

function hasAlignedTranslations(source, translated) {
  return Array.isArray(source)
    && Array.isArray(translated)
    && source.length === translated.length
    && translated.every((value, index) => isTranslation(source[index], value));
}

function localizedTag(code, labels, language) {
  return labels[code]?.[language] ?? code;
}

function appendTagRow(container, className, label, values, labels, language) {
  if (!values?.length) return;
  const row = makeElement("div", className);
  row.lang = language;
  row.append(makeElement("span", "metadata-label", label));
  for (const value of values) {
    row.append(makeElement("span", "metadata-tag", localizedTag(value, labels, language)));
  }
  container.append(row);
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
  state.words = [];
  state.selectedWord = null;
  state.remainingWords = [];
  renderLevels();
  loadLevel();
}

async function loadLevel() {
  state.loadController?.abort();
  const requestId = ++state.requestId;
  const controller = new AbortController();
  state.loadController = controller;
  const timeoutId = window.setTimeout(() => controller.abort(), 30000);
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
  elements.randomWord.disabled = true;
  elements.randomWord.hidden = Boolean(state.query);
  elements.summary.textContent = "";
  elements.title.textContent = `Từ vựng ${state.level}`;
  elements.kicker.textContent = levels.find((level) => level.id === state.level).note;
  elements.count.textContent = `${levelCounts[state.level].toLocaleString("vi-VN")} từ`;

  try {
    const response = await fetch(`./data/${state.level.toLowerCase()}.json`, { signal: controller.signal });
    if (!response.ok) throw new Error(`Tải dữ liệu ${state.level} thất bại (${response.status}).`);
    const words = await response.json();
    if (!Array.isArray(words)) throw new Error(`Dữ liệu ${state.level} không đúng định dạng.`);
    if (requestId !== state.requestId) return;
    state.searchIndex = createSearchIndex(words);
    state.words = words;
    resetRandomSequence(getMatchingWords());
    renderLanguageControls();
    renderWords();
  } catch (error) {
    if (requestId !== state.requestId) return;
    console.error(error);
    elements.list.setAttribute("aria-busy", "false");
    elements.list.replaceChildren();
    elements.error.hidden = false;
    elements.error.querySelector("span").textContent = controller.signal.aborted
      ? "Tải dữ liệu mất quá lâu. Hãy kiểm tra kết nối rồi thử lại."
      : "Hãy kiểm tra kết nối rồi thử tải lại trang.";
    elements.count.textContent = "";
    elements.summary.textContent = "";
  } finally {
    window.clearTimeout(timeoutId);
    if (state.loadController === controller) state.loadController = null;
  }
}

function createSearchIndex(words) {
  const index = new WeakMap();
  for (const word of words) {
    const senseText = (word.senses ?? []).flatMap((sense) => [
      ...(sense.glosses ?? []),
      ...(sense.glosses_vi ?? []),
      sense.note ?? "",
      sense.note_vi ?? "",
    ]);
    const searchable = [
      word.word,
      word.reading,
      word.romaji,
      ...(word.meanings ?? []),
      ...(word.meanings_vi ?? []),
      ...senseText,
    ].join(" ").toLocaleLowerCase();
    index.set(word, searchable);
  }
  return index;
}

function matchesSearch(word, query) {
  if (!query) return true;
  return state.searchIndex.get(word)?.includes(query) ?? false;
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
  appendTagRow(
    heading,
    "word-pos",
    translationLanguage === "vi" ? "Từ loại" : "Part of speech",
    word.pos,
    partOfSpeechLabels,
    translationLanguage,
  );
  top.append(heading, makeElement("span", "word-badge", word.level));
  const meaningValues = translationLanguage === "vi" ? word.meanings_vi : word.meanings;
  const meanings = makeElement("p", "word-meanings", meaningValues.join(" · "));
  meanings.lang = translationLanguage;
  card.append(top, meanings);

  if (word.senses?.length) {
    const details = makeElement("details", "word-senses");
    const summary = makeElement("summary", "", translationLanguage === "vi" ? "Chi tiết từng nghĩa" : "Sense details");
    summary.lang = translationLanguage;
    details.append(summary);
    const senseList = makeElement("ol", "sense-list");
    for (const sense of word.senses) {
      const senseItem = makeElement("li", "sense-item");
      const glossValues = translationLanguage === "vi" ? sense.glosses_vi : sense.glosses;
      const glosses = makeElement("p", "sense-glosses", (glossValues ?? []).join(" · "));
      glosses.lang = translationLanguage;
      senseItem.append(glosses);
      appendTagRow(
        senseItem,
        "sense-tags",
        translationLanguage === "vi" ? "Từ loại" : "Part of speech",
        sense.pos,
        partOfSpeechLabels,
        translationLanguage,
      );
      appendTagRow(
        senseItem,
        "sense-tags",
        translationLanguage === "vi" ? "Sắc thái" : "Usage",
        sense.misc,
        miscLabels,
        translationLanguage,
      );
      if (sense.note) {
        const note = makeElement(
          "p",
          "sense-note",
          translationLanguage === "vi" ? sense.note_vi : sense.note,
        );
        note.lang = translationLanguage;
        senseItem.append(note);
      }
      senseList.append(senseItem);
    }
    details.append(senseList);
    card.append(details);
  }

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
      if (translationLanguage === "vi") {
        const translationNotice = makeElement("span", "translation-note", "Bản dịch tiếng Việt được tạo bằng AI.");
        translationNotice.lang = "vi";
        example.append(translationNotice);
      }
      if (!item.furigana) example.append(makeElement("span", "furigana-note", "Phiên âm chưa có trong dữ liệu nguồn."));
      examples.append(example);
    }
    card.append(examples);
  } else card.append(makeElement("p", "no-examples", "Dữ liệu nguồn chưa có câu ví dụ cho từ này."));
  return card;
}

function getMatchingWords() {
  return state.words.filter((word) => matchesSearch(word, state.query));
}

function shuffleWords(words) {
  const shuffled = [...words];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function resetRandomSequence(words, currentWord = null) {
  if (!words.length) {
    state.selectedWord = null;
    state.remainingWords = [];
    return;
  }

  if (currentWord && words.includes(currentWord)) {
    state.selectedWord = currentWord;
    state.remainingWords = shuffleWords(words.filter((word) => word !== currentWord));
    return;
  }

  state.remainingWords = shuffleWords(words);
  state.selectedWord = state.remainingWords.pop();
}

function renderWords() {
  const results = getMatchingWords();
  const searching = Boolean(state.query);
  if (!searching) {
    if (!results.includes(state.selectedWord)) resetRandomSequence(results, state.selectedWord);
    state.remainingWords = state.remainingWords.filter(
      (word) => results.includes(word) && word !== state.selectedWord,
    );
  }
  const translationLanguage = state.language === "vi" && state.vietnameseAvailable ? "vi" : "en";
  elements.list.setAttribute("aria-busy", "false");
  elements.list.classList.toggle("search-results", searching);
  const visibleWords = searching ? results : state.selectedWord ? [state.selectedWord] : [];
  const cards = document.createDocumentFragment();
  for (const word of visibleWords) cards.append(createWordCard(word, translationLanguage));
  elements.list.replaceChildren(cards);
  elements.empty.hidden = results.length !== 0;
  elements.randomWord.hidden = searching;
  elements.randomWord.disabled = searching || results.length < 2;
  elements.summary.textContent = searching
    ? `${results.length.toLocaleString("vi-VN")} từ phù hợp`
    : state.selectedWord
      ? `Đang học: ${state.selectedWord.word} · ${state.words.length.toLocaleString("vi-VN")} từ ${state.level}`
      : "";
}

elements.randomWord.addEventListener("click", () => {
  const results = getMatchingWords();
  let remaining = state.remainingWords.filter(
    (word) => results.includes(word) && word !== state.selectedWord,
  );
  if (!remaining.length) remaining = shuffleWords(results.filter((word) => word !== state.selectedWord));
  state.selectedWord = remaining.pop() ?? null;
  state.remainingWords = remaining;
  renderWords();
});

elements.search.addEventListener("input", () => {
  state.query = elements.search.value.trim().toLocaleLowerCase();
  elements.randomWord.hidden = Boolean(state.query);
  if (state.words.length) {
    if (!state.query) resetRandomSequence(getMatchingWords(), state.selectedWord);
    renderWords();
  }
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
    resetRandomSequence(getMatchingWords(), state.selectedWord);
    renderWords();
    elements.search.blur();
  }
});

renderLevels();
loadLevel();
