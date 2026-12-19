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
  views.forEach((button, index) => {
    button.addEventListener("click", () => {
      viewer.classList.toggle("closeup", index === 1);
      views.forEach((item) => item.setAttribute("aria-pressed", String(button === item)));
    });
  });
}

// Keep navigation and language links aligned with the section in view.
const sectionLinks = Array.from(menu.querySelectorAll("[data-step]"));
const sections = Array.from(document.querySelectorAll(".module"));
const extras = Array.from(document.querySelectorAll(".collection, .restored"));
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
    for (const link of sectionLinks) {
      if (link.hash === fragment) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    if (sub) fragment = "#" + sub.id;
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
const figures = document.querySelectorAll('a[href$=".png"], a[href$=".svg"]');
if (figures.length && typeof HTMLDialogElement !== "undefined") {
  const dialog = document.createElement("dialog");
  const close = document.createElement("button");
  const photo = document.createElement("img");
  const english = document.documentElement.lang === "en";
  close.textContent = english ? "Close ×" : "关闭 ×";
  dialog.setAttribute("aria-label", english ? "Full figure" : "查看原图");
  dialog.append(close, photo);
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
const reports = document.querySelectorAll(".reports article");
const picks = document.querySelectorAll(".pick a");
function chooseReport(hash) {
  const selected = Array.from(picks).find((a) => a.hash === hash) || picks[0];
  if (!selected) return;
  for (const a of picks) {
    if (a === selected) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  }
  for (const report of reports) report.hidden = "#" + report.id !== selected.hash;
}
chooseReport(location.hash);
picks.forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    chooseReport(a.hash);
  }),
);
window.addEventListener("hashchange", () => chooseReport(location.hash));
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
        ? shown + " of " + cards.length + " deliverables"
        : "显示 " + shown + " / " + cards.length + " 类交付物";
}
filterButtons.forEach((button) => button.addEventListener("click", () => filterCards(button.dataset.filter)));
window.addEventListener("hashchange", () => {
  const card = document.getElementById(location.hash.slice(1));
  if (card?.matches("[data-categories][hidden]")) {
    filterCards("all");
    card.scrollIntoView();
  }
});
