const toggle = document.querySelector("#toggle");
const menu = document.querySelector("#menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
}
toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
document.addEventListener("click", (e) => {
  if (!toggle.contains(e.target)) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});

const viewer = document.querySelector(".complex");
if (viewer) {
  const views = viewer.querySelectorAll("button");
  const structure = viewer.querySelector(".viewer img");
  views.forEach((button, index) => {
    button.addEventListener("click", () => {
      structure.src = button.dataset.src;
      structure.alt = button.dataset.alt;
      viewer.classList.toggle("closeup", index === 1);
      views.forEach((item) => item.setAttribute("aria-pressed", String(button === item)));
    });
  });
}

// Keep navigation and language links aligned with the section in view.
const sectionLinks = Array.from(menu.querySelectorAll("[data-step]"));
const sections = Array.from(document.querySelectorAll(".module"));
const extras = Array.from(document.querySelectorAll(".collection, .restored, .capability-overview"));
const locale = document.querySelector(".lang");
const otherPage = locale.getAttribute("href");
function syncSection() {
  let fragment = location.hash;
  if (sections.length) {
    const pos = Math.min(innerHeight * 0.36, 300);
    const section = sections.find((el, i) => {
      const { top } = el.getBoundingClientRect();
      const bottom =
        sections[i + 1]?.getBoundingClientRect().top ??
        document.querySelector("main").getBoundingClientRect().bottom;
      return top <= pos && bottom > pos;
    });
    fragment = section ? "#" + section.id : "";
    const sub = extras.find(
      (el) => el.getBoundingClientRect().top <= pos && el.getBoundingClientRect().bottom > pos,
    );
    if (sub) fragment = "#" + (sub.id || "capabilities");
    const active = sectionLinks.findLast(
      (link) => document.getElementById(link.dataset.step)?.getBoundingClientRect().top <= pos,
    );
    for (const link of sectionLinks) {
      if (link === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    if (fragment === "#demo") {
      const state = document.querySelector(".reports")?.dataset.fragment;
      if (state && location.hash.startsWith("#report-")) fragment = "#" + state;
    }
  }
  if (document.querySelector("footer").getBoundingClientRect().top < innerHeight * 0.65)
    fragment = "#contact";
  locale.href = otherPage + fragment;
}
syncSection();
window.addEventListener("hashchange", syncSection);
window.addEventListener("scroll", syncSection, { passive: true });
window.addEventListener("resize", syncSection);
function openLinkedCase() {
  if (location.hash === "#project-1")
    document.querySelector("#project-1 + details")?.setAttribute("open", "");
}
openLinkedCase();
window.addEventListener("hashchange", openLinkedCase);

// Keep the reader in the current module when viewing the source figure.
const figures = document.querySelectorAll('a[href$=".png"], a[href$=".svg"], a[href$=".webp"]');
if (figures.length && typeof HTMLDialogElement !== "undefined") {
  const dialog = document.createElement("dialog");
  const close = document.createElement("button");
  const photo = document.createElement("img");
  const english = document.documentElement.lang === "en";
  close.textContent = english ? "Close ×" : "关闭 ×";
  dialog.setAttribute("aria-label", english ? "Full figure" : "查看原图");
  const caption = document.createElement("p");
  dialog.append(close, photo, caption);
  document.body.append(dialog);
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
  for (const link of figures)
    link.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      photo.alt = link.closest("figure").querySelector("img")?.alt || link.textContent.trim();
      const stage = link.closest(".stage");
      caption.hidden = !stage;
      if (stage)
        caption.textContent =
          stage.closest("article").getAttribute("aria-label") +
          " · " +
          stage.querySelector("figcaption span").textContent +
          " · " +
          stage.querySelector("h3").textContent;
      photo.src = link.href;
      dialog.showModal();
    });
}

for (const video of document.querySelectorAll(".motion video")) {
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        video.play().catch(() => {});
        observer.disconnect();
      }
    });
    observer.observe(video);
  }
}
const replay = document.querySelector(".reports");
if (replay) {
  const reports = [...replay.querySelectorAll("article")];
  const picks = [...replay.querySelectorAll(".pick a")];
  const controls = replay.querySelector(".play-controls");
  const previous = controls.querySelector('[data-action="prev"]');
  const next = controls.querySelector('[data-action="next"]');
  const status = replay.querySelector('[role="status"]');
  const english = document.documentElement.lang === "en";
  let selected = 0;
  let step = 0;
  controls.hidden = false;
  function showStep(index, number, interactive = false) {
    selected = index;
    const report = reports[selected];
    const total = report.children.length;
    step = Math.max(0, Math.min(number, total - 1));
    picks.forEach((a, i) => {
      if (i === selected) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
      reports[i].hidden = i !== selected;
    });
    [...report.children].forEach((s, i) => (s.hidden = i !== step));
    const leavingBack = document.activeElement === previous && step === 0;
    previous.disabled = step === 0;
    if (leavingBack) next.focus({ preventScroll: true });
    next.textContent =
      step === total - 1 ? (english ? "Next case →" : "下个案例 →") : english ? "Next →" : "下一步 →";
    const stage = report.children[step];
    const id = stage.id || report.id;
    for (const visible of [stage, stage.nextElementSibling]) {
      const image = visible?.querySelector("img");
      if (image) image.loading = "eager";
    }
    replay.dataset.fragment = id;
    if (interactive) {
      status.textContent =
        stage.querySelector(".replay-meta").innerText +
        " " +
        stage.querySelector("h3").textContent +
        " " +
        stage.querySelector("p").textContent;
      history.replaceState(history.state, "", "#" + id);
      const bounds = replay.getBoundingClientRect();
      if (bounds.top < document.querySelector("header").offsetHeight || bounds.bottom > innerHeight) {
        (bounds.height < innerHeight - 100 ? replay : report).scrollIntoView({ block: "start" });
      }
      syncSection();
    }
  }
  function restoreStep() {
    const [id, number] = location.hash.slice(1).split("-step-");
    const i = reports.findIndex((report) => report.id === id);
    if (i >= 0 || !replay.dataset.fragment || id === "demo") {
      showStep(Math.max(i, 0), Number.parseInt(number, 10) - 1 || 0);
      if (i >= 0) replay.scrollIntoView({ block: "start" });
    }
  }
  picks.forEach((a, i) =>
    a.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showStep(i, 0, true);
    }),
  );
  controls.addEventListener("click", (event) => {
    const action = event.target.dataset.action;
    if (action === "next" && step === reports[selected].children.length - 1)
      showStep((selected + 1) % reports.length, 0, true);
    else if (action) showStep(selected, action === "reset" ? 0 : step + (action === "next" ? 1 : -1), true);
  });
  restoreStep();
  syncSection();
  window.addEventListener("hashchange", restoreStep);
}
const filterButtons = document.querySelectorAll("[data-filter]");
const cards = document.querySelectorAll("[data-categories]");
function filterCards(filter) {
  for (const button of filterButtons)
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  let shown = 0;
  for (const card of cards) {
    card.hidden = filter !== "all" && !card.dataset.categories.split(" ").includes(filter);
    if (!card.hidden) shown++;
  }
  const status = document.querySelector("#filterStatus");
  if (status)
    status.textContent =
      document.documentElement.lang === "en"
        ? shown + " of " + cards.length + " research topics"
        : "显示 " + shown + " / " + cards.length + " 个研究主题";
}
filterButtons.forEach((button) => button.addEventListener("click", () => filterCards(button.dataset.filter)));
window.addEventListener("hashchange", () => {
  const card = document.getElementById(location.hash.slice(1));
  if (card?.matches("[data-categories][hidden]")) {
    filterCards("all");
    card.scrollIntoView();
  }
});
