"use strict";

const examples = [
  ["row", "space-between", "center", false, "Compare space-between com space-evenly e observe as extremidades."],
  ["column", "flex-end", "flex-end", false, "Na coluna, o eixo principal fica na vertical."],
  ["row", "flex-start", "center", true, "Os três primeiros itens partem de 40% do eixo principal. Desative a quebra para ver a compressão."],
  ["row", "flex-start", "stretch", false, "O espaço livre se divide na proporção 3, 5 e 1. Com flex-grow, pode não sobrar espaço para justify-content."],
  ["row", "space-between", "center", false, "order altera a ordem visual. Cada align-self tem prioridade sobre align-items."]
];
const itemRules = [
  [],
  [],
  ["flex: 7 1 40%", "flex: 7 1 40%", "flex: 7 1 40%", "flex: 5", "flex: 5"],
  ["flex: 3", "flex: 5", "flex: 1"],
  ["order: 3; align-self: flex-end", "order: 1; align-self: center", "order: 2; align-self: flex-start"]
];
const example = document.querySelector("#desafio");
const direction = document.querySelector("#direcao");
const justify = document.querySelector("#principal");
const align = document.querySelector("#cruzado");
const wrap = document.querySelector("#quebra");
const stage = document.querySelector("#layout");

function render() {
  const rules = itemRules[example.selectedIndex];
  const flow = direction.value + (wrap.checked ? " wrap" : " nowrap");
  stage.style.flexFlow = flow;
  stage.style.justifyContent = justify.value;
  stage.style.alignItems = align.value;
  stage.replaceChildren();
  let code = "#layout {\n  display: flex;\n  flex-flow: " + flow +
    ";\n  justify-content: " + justify.value + ";\n  align-items: " + align.value + ";\n}";
  for (let i = 0; i < (rules.length || 3); i++) {
    const item = document.createElement("span");
    item.textContent = i + 1;
    item.className = "item-" + (i + 1);
    if (rules[i]) {
      item.style.cssText = rules[i];
      code += "\n." + item.className + " { " + rules[i] + "; }";
    }
    stage.append(item);
  }
  document.querySelector("#regras").textContent = code;
}

function restore() {
  const values = examples[example.selectedIndex];
  direction.value = values[0];
  justify.value = values[1];
  align.value = values[2];
  wrap.checked = values[3];
  document.querySelector("#dica").textContent = values[4];
  render();
}

example.addEventListener("change", restore);
document.querySelector("#restaurar").addEventListener("click", restore);
for (const control of [direction, justify, align, wrap]) control.addEventListener("change", render);
restore();
