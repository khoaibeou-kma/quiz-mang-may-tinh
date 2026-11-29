"use strict";

const $ = (id) => document.getElementById(id);
const letters = ["A", "B", "C", "D"];
const itemById = new Map(ALL_ITEMS.map((item) => [item.uid, item]));
const chapterItems = Object.fromEntries(CHAPTERS.map(({ id }, index) => [
  id, ALL_ITEMS.filter((item) => item.chIdx === index)
]));
const scopeItems = (scope) => chapterItems[scope] ?? ALL_ITEMS;
const chapterLabel = (scope) => CHAPTERS.find(({ id }) => id === scope)?.label ?? "Tất cả chương";
const STORAGE_KEY = "quiz-mang-may-tinh:v1";
const tabs = [...document.querySelectorAll(".nav-tab")];
const wide = matchMedia("(min-width: 64rem)");
const preferredDark = matchMedia("(prefers-color-scheme: dark)");

function node(tag, text, classes) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (classes) element.className = classes;
  return element;
}

function button(text, classes, action) {
  const element = node("button", text, classes);
  element.type = "button";
  element.addEventListener("click", action);
  return element;
}

function validAnswers(answers) {
  return Object.fromEntries(ALL_ITEMS.flatMap(({ uid }) => {
    const pick = answers?.[uid];
    return Number.isInteger(pick) && pick >= 0 && pick < letters.length ? [[uid, pick]] : [];
  }));
}

function validIds(ids) {
  return Array.isArray(ids) ? [...new Set(ids.filter((id) => itemById.has(id)))] : [];
}

function cleanProgress(data = {}) {
  const answers = validAnswers(data.answers);
  return {
    answers,
    bookmarks: validIds(data.bookmarks),
    mistakes: Array.isArray(data.mistakes)
      ? validIds(data.mistakes)
      : ALL_ITEMS.filter((item) => answers[item.uid] !== undefined && answers[item.uid] !== item.a).map((item) => item.uid),
    exams: Number.isSafeInteger(data.exams) && data.exams >= 0 ? data.exams : 0,
    theme: data.theme === "light" || data.theme === "dark" ? data.theme : null,
    font: Number.isInteger(data.font) && data.font >= -2 && data.font <= 3 ? data.font : 0
  };
}

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function loadProgress() {
  const saved = readStorage(STORAGE_KEY);
  if (saved) return cleanProgress(saved);
  const legacyKey = `codex:visualization-widget-state-v2:${JSON.stringify([location.pathname, location.search])}`;
  return cleanProgress({ answers: readStorage(legacyKey)?.privateContent?.answers });
}

let progress = loadProgress();
let currentTab = "practice";
let currentTopic = "ch1";
let exam = null;
let timer;

const practice = {
  chapter: "ch1",
  filter: "all",
  order: null,
  current: null,
  held: null,
  grid: wide.matches,
  review: null
};

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

function shuffled(items) {
  const order = [...items];
  for (let i = order.length - 1; i > 0; i--) {
    const random = Math.floor(Math.random() * (i + 1));
    [order[i], order[random]] = [order[random], order[i]];
  }
  return order;
}

function announce(message) {
  $("announcer").textContent = message;
}

function applyAppearance() {
  const dark = (progress.theme ?? (preferredDark.matches ? "dark" : "light")) === "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document.documentElement.style.setProperty("--font-scale", String(1 + progress.font / 10));
  $("theme-toggle").setAttribute("aria-pressed", String(dark));
  $("theme-toggle").textContent = dark ? "Sáng" : "Tối";
  $("font-decrease").disabled = progress.font === -2;
  $("font-increase").disabled = progress.font === 3;
}

function setFocusMode(enabled) {
  document.body.classList.toggle("focus-mode", enabled);
  document.querySelector(".focus-bar").hidden = !enabled;
  $(enabled ? "focus-exit" : "focus-toggle").focus();
}

function showTab(name, focusTab = false) {
  currentTab = name;
  for (const tab of tabs) {
    const active = tab.dataset.tab === name;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    $(tab.getAttribute("aria-controls")).hidden = !active;
    if (active && focusTab) tab.focus();
  }
  if (name === "stats") renderStats();
  if (name === "theory" && !location.hash.startsWith("#ly-thuyet")) {
    history.replaceState(null, "", `#ly-thuyet-${currentTopic}`);
  } else if (name !== "theory" && location.hash.startsWith("#ly-thuyet")) {
    history.replaceState(null, "", location.pathname + location.search);
  }
  window.scrollTo(0, 0);
}

function measures(items) {
  const done = items.filter(({ uid }) => progress.answers[uid] !== undefined);
  const correct = done.filter(({ uid, a }) => progress.answers[uid] === a).length;
  return { done: done.length, correct, wrong: done.length - correct, total: items.length };
}

function practicePick(item) {
  return practice.filter === "review" ? practice.review.answers[item.uid] : progress.answers[item.uid];
}

function practiceItems() {
  const scope = scopeItems(practice.chapter);
  const ordered = practice.order ? practice.order.filter((item) => scope.includes(item)) : scope;
  switch (practice.filter) {
    case "unanswered":
      return ordered.filter(({ uid }) => progress.answers[uid] === undefined || uid === practice.held);
    case "calc":
      return ordered.filter((item) => item.calc);
    case "theory":
      return ordered.filter((item) => !item.calc);
    case "wrong":
      return ordered.filter(({ uid, a }) => {
        const pick = progress.answers[uid];
        return pick !== undefined && pick !== a;
      });
    case "bookmarked":
      return ordered.filter(({ uid }) => progress.bookmarks.includes(uid) || uid === practice.held);
    case "review":
      return ordered.filter(({ uid }) => practice.review.ids.has(uid));
    default:
      return ordered;
  }
}

function setPractice(chapter, filter = "all") {
  practice.chapter = chapter;
  practice.filter = filter;
  practice.current = null;
  practice.held = null;
  if (filter !== "review") practice.review = null;
  renderPractice();
}

function practiceNumber(item) {
  return practice.chapter === "all" ? item.globalNum : item.localNum;
}

function movePractice(item) {
  if (!item || item.uid === practice.current) return;
  practice.held = null;
  practice.current = item.uid;
  renderPractice();
  $("practice-question").focus();
}

function setMistake(item, picked) {
  const index = progress.mistakes.indexOf(item.uid);
  if (picked === item.a && index >= 0) progress.mistakes.splice(index, 1);
  if (picked !== item.a && index < 0) progress.mistakes.push(item.uid);
}

function choosePractice(item, picked) {
  if (practicePick(item) !== undefined) return;
  if (practice.filter === "unanswered") practice.held = item.uid;
  if (practice.filter === "review") practice.review.answers[item.uid] = picked;
  progress.answers[item.uid] = picked;
  setMistake(item, picked);
  saveProgress();
  renderPractice();
  $("practice-options").children[picked].focus();
}

function renderOptions(container, item, picked, reveal, onChoose) {
  const options = item.opts.map((text, index) => {
    const option = button(undefined, "option", () => onChoose(index));
    option.append(node("span", letters[index], "option-letter"), node("span", text, "option-text"));
    const selected = picked === index;
    if (reveal) {
      option.setAttribute("aria-disabled", "true");
      option.classList.add("is-locked");
      if (!selected) option.tabIndex = -1;
      if (item.a === index || selected) {
        const correct = item.a === index;
        option.classList.add(correct ? "is-correct" : "is-wrong");
        option.append(node("span", correct ? "✓" : "✗", "option-mark"));
        option.setAttribute("aria-label", `${letters[index]}. ${text}, ${correct ? "đáp án đúng" : "bạn chọn sai"}`);
      }
    } else {
      option.classList.toggle("is-selected", selected);
      option.setAttribute("aria-pressed", String(selected));
    }
    return option;
  });
  container.replaceChildren(...options);
}

function renderQuestionGrid(container, items, numberFor, statesFor, onChoose) {
  const buttons = items.map((item, index) => {
    const { active, marked, status, label } = statesFor(item);
    const number = numberFor(item, index);
    const element = button(String(number), "grid-button", () => onChoose(item, index));
    if (active) element.setAttribute("aria-current", "true");
    if (marked) element.classList.add("is-marked");
    if (status) element.classList.add(`is-${status}`);
    element.setAttribute("aria-label", `Câu ${number}, ${label}${marked ? ", đã đánh dấu" : ""}`);
    return element;
  });
  container.replaceChildren(...buttons);
}

function renderPractice() {
  const filter = $("practice-filter");
  const reviewOption = filter.querySelector('[value="review"]');
  reviewOption.hidden = practice.review === null;
  if (practice.review) reviewOption.textContent = practice.review.label;
  filter.value = practice.filter;
  $("practice-chapter").value = practice.chapter;
  $("practice-shuffle").setAttribute("aria-pressed", String(practice.order !== null));
  $("practice-shuffle").textContent = `Xáo trộn: ${practice.order ? "Bật" : "Tắt"}`;

  const { done, correct, wrong, total } = measures(scopeItems(practice.chapter));
  $("practice-progress-label").textContent = `Đã làm ${done}/${total}`;
  $("practice-score").textContent = `${correct} đúng · ${wrong} sai`;
  $("practice-progress").setAttribute("aria-valuemax", total);
  $("practice-progress").setAttribute("aria-valuenow", done);
  $("practice-progress").firstElementChild.style.width = `${100 * done / total}%`;
  $("practice-number").max = total;

  const items = practiceItems();
  const index = Math.max(0, items.findIndex(({ uid }) => uid === practice.current));
  const item = items[index];
  practice.current = item?.uid ?? null;
  $("practice-card").hidden = !item;
  $("practice-empty").hidden = Boolean(item);
  $("practice-grid-panel").hidden = !practice.grid || !item;
  $("practice-grid-toggle").setAttribute("aria-expanded", String(practice.grid && Boolean(item)));
  if (!item) return;

  $("practice-meta").textContent = `${item.chLabel} · Câu ${practiceNumber(item)}/${total}`;
  $("practice-kind").textContent = item.calc ? "Tính toán" : "Lý thuyết";
  $("practice-topic").textContent = item.tag;
  $("practice-question").textContent = item.q;
  $("practice-prev").disabled = index === 0;
  $("practice-next").disabled = index === items.length - 1;
  const marked = progress.bookmarks.includes(item.uid);
  $("practice-bookmark").setAttribute("aria-pressed", String(marked));
  $("practice-bookmark").textContent = marked ? "★ Đã đánh dấu" : "☆ Đánh dấu";

  const picked = practicePick(item);
  const answered = picked !== undefined;
  renderOptions($("practice-options"), item, picked, answered, (choice) => choosePractice(item, choice));
  const feedback = $("practice-feedback");
  feedback.hidden = !answered;
  feedback.className = "feedback";
  feedback.replaceChildren();
  if (answered) {
    const correct = picked === item.a;
    feedback.classList.add(correct ? "is-correct" : "is-wrong");
    const result = correct ? "Chính xác" : `Chưa chính xác. Bạn chọn ${letters[picked]}`;
    feedback.append(
      node("strong", `${result}. Đáp án đúng là ${letters[item.a]}.`),
      node("p", item.exp, "explanation")
    );
  }
  if (!practice.grid) return;
  $("practice-grid-caption").textContent = `${chapterLabel(practice.chapter)} · ${items.length} câu`;
  renderQuestionGrid($("practice-grid"), items, practiceNumber, (entry) => {
    const answer = practicePick(entry);
    const status = answer === undefined ? null : answer === entry.a ? "correct" : "wrong";
    return {
      active: item === entry,
      marked: progress.bookmarks.includes(entry.uid),
      status,
      label: status === null ? "chưa làm" : status === "correct" ? "đúng" : "sai"
    };
  }, (entry) => {
    const wasCurrent = entry.uid === practice.current;
    if (!wide.matches) practice.grid = false;
    if (wasCurrent) {
      if (!wide.matches) renderPractice();
      $("practice-question").focus();
    } else {
      movePractice(entry);
    }
  });
}

function startReview(ids, label, firstId = null) {
  practice.review = { ids: new Set(ids), answers: {}, label };
  practice.order = null;
  practice.chapter = "all";
  practice.filter = "review";
  practice.current = firstId;
  practice.held = null;
  renderPractice();
  showTab("practice");
  $("practice-question").focus();
}

function renderTheory() {
  $("topic-list").replaceChildren(...THEORY_TOPICS.map((topic) => {
    const pick = button(undefined, "topic-button", () => {
      currentTopic = topic.id;
      history.replaceState(null, "", `#ly-thuyet-${topic.id}`);
      renderTheory();
      focusTheoryHeading($("theory-title"));
    });
    pick.append(node("span", topic.label ?? chapterLabel(topic.id), "muted"), node("strong", topic.title));
    if (topic.id === currentTopic) pick.setAttribute("aria-current", "true");
    return pick;
  }));
  const topic = THEORY_TOPICS.find(({ id }) => id === currentTopic);
  const content = $("theory-content");
  const heading = node("h3", topic.title);
  heading.id = "theory-title";
  heading.tabIndex = -1;
  const overview = node("div", undefined, "theory-overview");
  overview.append(heading, node("p", topic.summary, "muted"), node("small", topic.source, "muted"));
  if (Object.hasOwn(chapterItems, topic.id)) {
    overview.append(button(`Luyện tập ${chapterLabel(topic.id).toLowerCase()}`, "btn btn-primary", () => {
      setPractice(topic.id);
      showTab("practice", true);
    }));
  }

  const outline = node("details", undefined, "theory-outline");
  outline.open = true;
  const links = node("ul");
  outline.append(node("summary", `Mục lục · ${topic.sections.length} mục`), links);
  content.replaceChildren(overview, outline);
  topic.sections.forEach(({ title, points, source, example }, index) => {
    const section = node("section", undefined, "theory-section");
    const sectionHeading = node("h4", title);
    sectionHeading.id = `ly-thuyet-${topic.id}-muc-${index + 1}`;
    sectionHeading.tabIndex = -1;
    section.setAttribute("aria-labelledby", sectionHeading.id);
    const link = node("a", title);
    link.href = `#${sectionHeading.id}`;
    const entry = node("li");
    entry.append(link);
    links.append(entry);
    const list = node("ul");
    list.append(...points.map((point) => node("li", point)));
    section.append(sectionHeading, list);
    if (example) {
      const workedExample = node("div", undefined, "theory-example");
      workedExample.append(node("strong", "Ví dụ"), node("p", example));
      section.append(workedExample);
    }
    if (source) section.append(node("small", source, "muted"));
    content.append(section);
  });
}

function focusTheoryHeading(heading) {
  heading.focus({ preventScroll: true });
  const headerBottom = document.querySelector(".app-header").getBoundingClientRect().bottom;
  window.scrollTo(0, window.scrollY + heading.getBoundingClientRect().top - headerBottom - 16);
}

function openTheoryFromHash() {
  const match = location.hash.match(/^#ly-thuyet(?:-(intro|ch[1-6])(?:-muc-\d+)?)?$/);
  if (!match) return;
  const topic = match[1] ?? "ch1";
  if (!THEORY_TOPICS.some(({ id }) => id === topic)) return;
  if (currentTopic !== topic) {
    currentTopic = topic;
    renderTheory();
  }
  if (currentTab !== "theory") showTab("theory");
  const section = $(location.hash.slice(1));
  if (section) focusTheoryHeading(section);
}

function renderStats() {
  const { done, correct, wrong, total } = measures(ALL_ITEMS);
  const tiles = [
    ["Đã luyện tập", `${done}/${total}`],
    ["Câu đúng", correct],
    ["Câu sai", wrong],
    ["Lượt thi thử", progress.exams]
  ];
  $("stats-overview").replaceChildren(...tiles.map(([label, value]) => {
    const card = node("div", undefined, "card stat-card");
    card.append(node("p", label, "muted"), node("strong", value, "stat-value"));
    return card;
  }));
  $("stats-chapters").replaceChildren(...CHAPTERS.map(({ id, label }) => {
    const { done, correct, total } = measures(chapterItems[id]);
    const row = node("div", undefined, "chapter-row");
    row.append(
      node("strong", label),
      node("span", `Đã làm ${done}/${total} · ${correct} đúng`, "muted"),
      button("Luyện tập", "btn", () => {
        setPractice(id);
        showTab("practice", true);
      })
    );
    return row;
  }));
  $("notebook-count").textContent = progress.mistakes.length;
  $("notebook-review").disabled = !progress.mistakes.length;
  const notebook = ALL_ITEMS.filter(({ uid }) => progress.mistakes.includes(uid));
  $("notebook-list").replaceChildren(...(notebook.length ? notebook.map((item) => {
    const row = node("div", undefined, "chapter-row");
    const label = node("div");
    label.append(node("strong", `${item.chLabel} · Câu ${item.localNum}`), node("p", item.q, "muted"));
    row.append(label, button("Ôn câu", "btn", () => startReview(progress.mistakes, "Sổ tay lỗi sai", item.uid)));
    return row;
  }) : [node("p", "Sổ tay chưa có câu sai.", "muted")]));
}

function renderExam() {
  $("exam-config").hidden = exam !== null;
  $("exam-active").hidden = exam === null || exam.finished;
  $("exam-results").hidden = !exam?.finished;
  if (!exam) return;
  if (exam.finished) {
    renderExamResult();
    return;
  }

  const item = exam.items[exam.index];
  $("exam-progress").textContent = `Đã chọn ${Object.keys(exam.answers).length}/${exam.items.length}`;
  $("exam-meta").textContent = `Câu ${exam.index + 1}/${exam.items.length} · ${item.chLabel}`;
  $("exam-question").textContent = item.q;
  $("exam-prev").disabled = exam.index === 0;
  $("exam-next").disabled = exam.index === exam.items.length - 1;
  const flagged = exam.flags.has(item.uid);
  $("exam-flag").textContent = flagged ? "★ Đã đánh dấu" : "☆ Đánh dấu xem lại";
  $("exam-flag").setAttribute("aria-pressed", String(flagged));
  renderOptions($("exam-options"), item, exam.answers[item.uid], false, (index) => {
    if (Date.now() >= exam.deadline) {
      finishExam(true);
      return;
    }
    exam.answers[item.uid] = index;
    renderExam();
    $("exam-options").children[index].focus();
  });
  renderQuestionGrid($("exam-grid"), exam.items, (_, index) => index + 1, (entry) => {
    const answered = exam.answers[entry.uid] !== undefined;
    return {
      active: item === entry,
      marked: exam.flags.has(entry.uid),
      status: answered ? "answered" : null,
      label: answered ? "đã chọn" : "chưa chọn"
    };
  }, (_, index) => moveExam(index));
}

function updateTimer() {
  const left = Math.max(0, Math.ceil((exam.deadline - Date.now()) / 1000));
  const minutes = Math.floor(left / 60);
  $("exam-timer").textContent = `${String(minutes).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
  $("exam-timer").classList.toggle("is-low", left < 60);
  if (left === 0) finishExam(true);
}

function moveExam(index) {
  if (index < 0 || index >= exam.items.length) return;
  exam.index = index;
  renderExam();
  $("exam-question").focus();
}

function finishExam(timedOut) {
  if (exam.finished) return;
  clearInterval(timer);
  exam.finished = true;
  exam.timedOut = timedOut;
  for (const item of exam.items) {
    const picked = exam.answers[item.uid];
    if (picked !== undefined) setMistake(item, picked);
  }
  progress.exams++;
  saveProgress();
  $("exam-result-filter").value = "all";
  renderExam();
  if (currentTab === "exam") $("exam-result-title").focus();
  else if (currentTab === "stats") renderStats();
  if (timedOut) announce("Hết giờ. Đề thi đã được tự động nộp.");
}

function examStatus(item) {
  const picked = exam.answers[item.uid];
  if (picked === undefined) return "blank";
  return picked === item.a ? "correct" : "wrong";
}

function renderExamResult() {
  const total = exam.items.length;
  const correct = exam.items.filter((item) => examStatus(item) === "correct").length;
  const wrong = exam.items.filter((item) => examStatus(item) === "wrong").length;
  const grade = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 }).format(10 * correct / total);
  const timed = exam.timedOut ? "Hết giờ. " : "";
  $("exam-result-summary").textContent = `${timed}${grade}/10 điểm · ${correct}/${total} đúng · ${wrong} sai · ${total - correct - wrong} chưa chọn`;
  $("exam-retry").hidden = wrong === 0;
  const filter = $("exam-result-filter").value;
  const rows = exam.items.flatMap((item, index) => {
    const status = examStatus(item);
    if (filter !== "all" && filter !== status) return [];
    const result = node("details", undefined, `result-item is-${status}`);
    const label = { correct: "Đúng", wrong: "Sai", blank: "Chưa chọn" }[status];
    const pick = exam.answers[item.uid];
    const chosen = pick === undefined ? "Bạn chưa chọn đáp án." : `Bạn chọn ${letters[pick]}. ${item.opts[pick]}`;
    result.append(
      node("summary", `Câu ${index + 1} · ${label} · ${item.q}`),
      node("p", chosen),
      node("p", `Đáp án đúng: ${letters[item.a]}. ${item.opts[item.a]}`),
      node("p", item.exp, "explanation")
    );
    return [result];
  });
  $("exam-result-list").replaceChildren(...(rows.length ? rows : [node("p", "Không có câu hỏi phù hợp.", "muted")]));
}

function backupMessage(message) {
  const status = $("backup-status");
  status.hidden = false;
  status.textContent = message;
}

function exportProgress() {
  const data = JSON.stringify({ app: STORAGE_KEY, ...progress }, null, 2);
  const url = URL.createObjectURL(new Blob([data], { type: "application/json" }));
  const link = node("a");
  link.href = url;
  link.download = "sao-luu-mang-may-tinh.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function restoreProgress(file) {
  let data;
  try {
    data = file.size <= 1024 * 1024 ? JSON.parse(await file.text()) : null;
  } catch {
    data = null;
  }
  if (data?.app !== STORAGE_KEY || !data.answers || typeof data.answers !== "object" || Array.isArray(data.answers)) {
    backupMessage("Tệp không phải bản sao lưu hợp lệ của quiz Mạng máy tính.");
    return;
  }
  if (!confirm("Thay tiến độ hiện tại bằng tiến độ từ tệp sao lưu?")) return;
  progress = cleanProgress(data);
  const saved = saveProgress();
  applyAppearance();
  setPractice(practice.chapter);
  if (currentTab === "stats") renderStats();
  backupMessage(saved ? "Đã khôi phục tiến độ." : "Đã khôi phục cho phiên này. Trình duyệt không lưu được tiến độ.");
}

for (const tab of tabs) {
  tab.addEventListener("click", () => showTab(tab.dataset.tab));
  tab.addEventListener("keydown", (event) => {
    const index = tabs.indexOf(tab);
    const target = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    showTab(tabs[target].dataset.tab, true);
  });
}

$("practice-chapter").addEventListener("change", (event) => {
  setPractice(event.target.value, practice.filter === "review" ? "all" : practice.filter);
});
$("practice-filter").addEventListener("change", (event) => setPractice(practice.chapter, event.target.value));
$("practice-clear-filter").addEventListener("click", () => {
  setPractice(practice.chapter);
  $("practice-question").focus();
});
$("practice-shuffle").addEventListener("click", () => {
  practice.order = practice.order ? null : shuffled(ALL_ITEMS);
  setPractice(practice.chapter, practice.filter);
});
$("practice-grid-toggle").addEventListener("click", () => {
  practice.grid = !practice.grid;
  renderPractice();
  if (practice.grid && !wide.matches && !$("practice-grid-panel").hidden) $("practice-grid-close").focus();
});
$("practice-grid-close").addEventListener("click", () => {
  practice.grid = false;
  renderPractice();
  $("practice-grid-toggle").focus();
});
wide.addEventListener("change", ({ matches }) => {
  practice.grid = matches;
  renderPractice();
});

function stepPractice(offset) {
  const items = practiceItems();
  const index = items.findIndex(({ uid }) => uid === practice.current);
  movePractice(items[index + offset]);
}

$("practice-prev").addEventListener("click", () => stepPractice(-1));
$("practice-next").addEventListener("click", () => stepPractice(1));
$("practice-bookmark").addEventListener("click", () => {
  const index = progress.bookmarks.indexOf(practice.current);
  if (index >= 0) {
    progress.bookmarks.splice(index, 1);
    if (practice.filter === "bookmarked") practice.held = practice.current;
  } else {
    progress.bookmarks.push(practice.current);
  }
  saveProgress();
  renderPractice();
});
$("practice-reset").addEventListener("click", () => {
  if (!confirm(`Xóa các đáp án luyện tập trong phạm vi ${chapterLabel(practice.chapter).toLowerCase()}?`)) return;
  const items = scopeItems(practice.chapter);
  for (const { uid } of items) delete progress.answers[uid];
  saveProgress();
  setPractice(practice.chapter);
  announce("Đã làm mới phạm vi luyện tập.");
});
$("practice-jump").addEventListener("submit", (event) => {
  event.preventDefault();
  const target = scopeItems(practice.chapter).find((item) => practiceNumber(item) === $("practice-number").valueAsNumber);
  if (!target) return;
  practice.order = null;
  practice.filter = "all";
  practice.review = null;
  practice.current = target.uid;
  practice.held = null;
  renderPractice();
  $("practice-question").focus();
});

$("exam-chapter").addEventListener("change", (event) => {
  const input = $("exam-count");
  input.max = scopeItems(event.target.value).length;
  if (input.valueAsNumber > Number(input.max)) input.value = input.max;
});
$("exam-config").addEventListener("submit", (event) => {
  event.preventDefault();
  exam = {
    items: shuffled(scopeItems($("exam-chapter").value)).slice(0, $("exam-count").valueAsNumber),
    index: 0,
    answers: {},
    flags: new Set(),
    deadline: Date.now() + $("exam-minutes").valueAsNumber * 60000,
    finished: false
  };
  renderExam();
  updateTimer();
  timer = setInterval(updateTimer, 250);
  $("exam-question").focus();
});
$("exam-prev").addEventListener("click", () => moveExam(exam.index - 1));
$("exam-next").addEventListener("click", () => moveExam(exam.index + 1));
$("exam-flag").addEventListener("click", () => {
  const { uid } = exam.items[exam.index];
  if (!exam.flags.delete(uid)) exam.flags.add(uid);
  renderExam();
});
$("exam-submit").addEventListener("click", () => {
  const blank = exam.items.length - Object.keys(exam.answers).length;
  if (blank && !confirm(`Bạn còn ${blank} câu chưa chọn. Nộp bài ngay?`)) return;
  finishExam(Date.now() >= exam.deadline);
});
$("exam-cancel").addEventListener("click", () => {
  if (!confirm("Hủy đề thi hiện tại?")) return;
  clearInterval(timer);
  exam = null;
  renderExam();
  $("exam-chapter").focus();
});
$("exam-new").addEventListener("click", () => {
  exam = null;
  renderExam();
  $("exam-chapter").focus();
});
$("exam-result-filter").addEventListener("change", renderExamResult);
$("exam-retry").addEventListener("click", () => {
  startReview(exam.items.filter((item) => examStatus(item) === "wrong").map(({ uid }) => uid), "Câu sai từ đề thi");
});
$("notebook-review").addEventListener("click", () => startReview(progress.mistakes, "Sổ tay lỗi sai"));

$("focus-toggle").addEventListener("click", () => {
  if (currentTab !== "practice") showTab("practice");
  setFocusMode(true);
});
$("focus-exit").addEventListener("click", () => setFocusMode(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.body.classList.contains("focus-mode")) setFocusMode(false);
});
$("theme-toggle").addEventListener("click", () => {
  progress.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyAppearance();
  saveProgress();
});
preferredDark.addEventListener("change", applyAppearance);
for (const [id, change] of [["font-decrease", -1], ["font-increase", 1]]) {
  $(id).addEventListener("click", () => {
    progress.font += change;
    applyAppearance();
    saveProgress();
  });
}
$("backup-open").addEventListener("click", () => {
  $("backup-status").hidden = true;
  $("backup-dialog").showModal();
});
$("backup-export").addEventListener("click", exportProgress);
$("backup-import").addEventListener("click", () => $("backup-file").click());
$("backup-file").addEventListener("change", (event) => {
  const file = event.target.files[0];
  event.target.value = "";
  if (file) restoreProgress(file);
});

$("bank-count").textContent = `${ALL_ITEMS.length} câu trắc nghiệm · ${CHAPTERS.length} chương`;
applyAppearance();
renderTheory();
renderPractice();
openTheoryFromHash();
window.addEventListener("hashchange", openTheoryFromHash);
