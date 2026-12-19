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

const tabs = [...document.querySelectorAll(".tabs a")];
if (tabs.length) {
  const panels = tabs.map((tab) => document.querySelector(tab.hash));
  const list = tabs[0].parentElement;
  list.setAttribute("role", "tablist");
  list.setAttribute("aria-label", document.querySelector("#cases h2").textContent);
  function select(index) {
    tabs.forEach((tab, i) => {
      tab.tabIndex = i === index ? 0 : -1;
      tab.setAttribute("aria-selected", String(i === index));
      panels[i].hidden = i !== index;
    });
  }
  tabs.forEach((tab, i) => {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panels[i].id);
    panels[i].setAttribute("role", "tabpanel");
    panels[i].setAttribute("aria-labelledby", tab.id);
    panels[i].tabIndex = 0;
    tab.addEventListener("click", (e) => {
      e.preventDefault();
      select(i);
    });
    tab.addEventListener("keydown", (e) => {
      const next = {
        ArrowUp: i - 1,
        ArrowLeft: i - 1,
        ArrowRight: i + 1,
        ArrowDown: i + 1,
        Home: 0,
        End: tabs.length - 1,
        " ": i,
      }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      const n = (next + tabs.length) % tabs.length;
      select(n);
      tabs[n].focus();
    });
  });
  function showLinkedProject() {
    const index = tabs.findIndex((tab) => tab.hash === location.hash);
    if (location.hash === "#demo") select(3);
    else if (index >= 0) select(index);
  }
  select(0);
  showLinkedProject();
  window.addEventListener("hashchange", showLinkedProject);
}
