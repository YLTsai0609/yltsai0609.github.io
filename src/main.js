import "./feed-demo.js";

// Accessible tabs: click to select, ArrowLeft/ArrowRight to move between tabs.
const tabs = [...document.querySelectorAll('[role="tab"]')];

function select(tab) {
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
  }
}

// The tab bar sticks to the top. When switching tabs after scrolling down,
// jump back to the start of the panel so its first screen is what shows.
const bar = document.querySelector(".tabs");
const hero = document.getElementById("hero");

function toPanelTop() {
  const top = hero.getBoundingClientRect().bottom + window.scrollY;
  const barTop = top + parseFloat(getComputedStyle(bar).marginTop);
  if (window.scrollY > barTop) window.scrollTo({ top: barTop });
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => {
    select(tab);
    toPanelTop();
  });
  tab.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    next.focus();
    select(next);
  });
});
