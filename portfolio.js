"use strict";

const page = document.documentElement;
const languageGroup = document.querySelector(".languages");
const languageButtons = [...languageGroup.querySelectorAll("button")];
const translations = [
  ["data-en", "textContent"],
  ["data-aria-en", "aria-label"],
  ["data-alt-en", "alt"],
].flatMap(([source, target]) =>
  [...document.querySelectorAll("[" + source + "]")].map(element => ({
    element,
    target,
    pt: target === "textContent" ? element.textContent : element.getAttribute(target),
    en: element.getAttribute(source),
  })),
);

function setLanguage(language) {
  page.lang = language === "en" ? "en" : "pt-BR";
  for (const { element, target, ...copy } of translations) {
    if (target === "textContent") {
      element.textContent = copy[language];
    } else {
      element.setAttribute(target, copy[language]);
    }
  }
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  }
}

const languageKey = "benedito-portfolio-language";
try {
  setLanguage(localStorage.getItem(languageKey) === "en" ? "en" : "pt");
} catch {
  setLanguage("pt");
}
languageGroup.hidden = false;
for (const button of languageButtons) {
  button.addEventListener("click", () => {
    const language = button.dataset.language;
    setLanguage(language);
    try {
      localStorage.setItem(languageKey, language);
    } catch {
      // Switching still works when storage is blocked.
    }
  });
}

const navLinks = [...document.querySelectorAll(".navigation a")];

function updateCurrentSection() {
  for (const link of navLinks) {
    if (link.hash === location.hash) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

updateCurrentSection();
window.addEventListener("hashchange", updateCurrentSection);

const themeToggle = document.querySelector(".theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');

themeToggle.setAttribute("aria-pressed", String(page.dataset.theme === "dark"));
themeToggle.hidden = false;
themeToggle.addEventListener("click", () => {
  const dark = page.dataset.theme !== "dark";
  page.dataset.theme = dark ? "dark" : "light";
  themeColor.content = dark ? "#0f1525" : "#f5f7fc";
  themeToggle.setAttribute("aria-pressed", String(dark));
  try {
    localStorage.setItem("benedito-portfolio-theme", page.dataset.theme);
  } catch {
    // Switching still works when storage is blocked.
  }
});
