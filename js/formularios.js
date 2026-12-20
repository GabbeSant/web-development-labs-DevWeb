"use strict";

const form = document.querySelector("form");
const output = document.querySelector("#dados");
const level = document.querySelector("#nivel");

form.addEventListener("input", () => {
  level.textContent = form.elements.Interesse.value;
  output.hidden = true;
});

form.addEventListener("reset", () => {
  output.textContent = "";
  output.hidden = true;
  level.textContent = "50";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const lines = [];
  for (const key of new Set(data.keys())) {
    lines.push(key + " → " + (data.getAll(key).join(", ").trim() || "—"));
  }
  const selected = document.querySelector("#arquivo").files.length > 0;
  lines.push("Arquivo → " + (selected ? "selecionado" : "nenhum"));
  output.textContent = lines.join("\n");
  output.hidden = false;
  output.focus();
});
