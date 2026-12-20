"use strict";

const result = document.querySelector("#resposta");
const toggle = document.querySelector("#fundo");
const add = (a, b) => a + b;
document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const a = document.querySelector("#a").valueAsNumber;
  const b = document.querySelector("#b").valueAsNumber;
  const total = add(a, b);
  result.textContent = Number.isFinite(total)
    ? a + " + " + b + " = " + Number(total.toPrecision(15))
    : "Resultado muito grande. Tente números menores.";
});
toggle.addEventListener("click", () => {
  const changed = document.querySelector("#soma").classList.toggle("warm");
  toggle.setAttribute("aria-pressed", String(changed));
});

const steps = [
  ["Quer namorar comigo?", "(^‿^)"],
  ["Tem certeza?", "(o.o)"],
  ["Nem com um buquê?", "(•‿•)"],
  ["Última rodada?", "(•_•)"],
  ["Tudo bem! Fim da brincadeira.", "(^‿^)"]
];
const yes = document.querySelector("#sim");
const no = document.querySelector("#nao");
const reset = document.querySelector("#reiniciar");
let step = 0;

function showStep([text, face], finished = false) {
  document.querySelector("#pergunta").textContent = text;
  document.querySelector("#rosto").textContent = face;
  yes.hidden = no.hidden = finished;
  if (finished) reset.focus();
}

yes.addEventListener("click", () => showStep(["Assim eu fico tímido!", "(◡‿◡)"], true));
no.addEventListener("click", () => {
  if (step < steps.length - 1) step++;
  showStep(steps[step], step === steps.length - 1);
});
reset.addEventListener("click", () => {
  step = 0;
  showStep(steps[step]);
  yes.focus();
});
showStep(steps[step]);
