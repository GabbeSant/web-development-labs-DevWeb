"use strict";

const themeButton = document.querySelector("#tema");
const themeKey = "web-development-labs:tema";

function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.title = dark ? "Usar tema claro" : "Usar tema escuro";
}

function readTheme() {
  try {
    return localStorage.getItem(themeKey) === "dark";
  } catch {
    return false;
  }
}

setTheme(readTheme());
window.addEventListener("pageshow", (event) => {
  if (event.persisted) setTheme(readTheme());
});
themeButton.addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme !== "dark");
  try {
    localStorage.setItem(themeKey, document.documentElement.dataset.theme);
  } catch {
    // O tema continua disponível nesta página mesmo com armazenamento bloqueado.
  }
});
