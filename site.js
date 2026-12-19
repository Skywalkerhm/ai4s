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
