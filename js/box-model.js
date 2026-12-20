"use strict";

const box = document.querySelector("#caixa");
const ranges = document.querySelectorAll('input[type="range"]');
const model = document.querySelector("#modelo");
const border = document.querySelector("#estilo");
const display = document.querySelector("#display");

function measure() {
  for (const range of ranges) {
    document.querySelector("#" + range.id + "-valor").textContent = range.value;
    const property = range.id === "border" ? "borderWidth" : range.id;
    box.style[property] = range.value + "px";
  }
  box.style.boxSizing = model.value;
  box.style.borderStyle = border.value;
  const computed = getComputedStyle(box);
  const total = box.offsetWidth + 2 * parseFloat(computed.marginLeft);
  document.querySelector("#medidas").textContent =
    "Largura declarada · 128 px\nCom borda e padding · " + box.offsetWidth + " px\nCom margens · " + total + " px";
  document.querySelector("#fluxo").style.setProperty("--display", display.value);
}
for (const control of [...ranges, model, border, display]) control.addEventListener("input", measure);
measure();
