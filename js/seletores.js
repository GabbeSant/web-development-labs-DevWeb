"use strict";

const selector = document.querySelector("#regra");
const example = document.querySelector("#alvos");
const sample = document.querySelector("#cascata");
const internal = document.querySelector("#interno");
const inline = document.querySelector("#inline");
// A folha interna repete o seletor externo intencionalmente.
const style = document.createElement("style");
document.head.append(style);

function selectElements() {
  example.querySelectorAll(".match").forEach((node) => node.classList.remove("match"));
  const nodes = example.querySelectorAll(":scope " + selector.value);
  for (const node of nodes) node.classList.add("match");
  document.querySelector("#contagem").textContent =
    nodes.length === 1 ? "1 elemento selecionado." : nodes.length + " elementos selecionados.";
}

function compareStyles() {
  style.textContent = internal.checked ? "#cascata { color: #3e40b7; }" : "";
  sample.style.color = inline.checked ? "#a52936" : "";
  sample.textContent = inline.checked ? "Inline · vermelho" :
    internal.checked ? "Interno · azul" : "Externo · verde";
}

selector.addEventListener("change", selectElements);
internal.addEventListener("change", compareStyles);
inline.addEventListener("change", compareStyles);
selectElements();
compareStyles();
