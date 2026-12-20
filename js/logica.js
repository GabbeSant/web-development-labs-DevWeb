"use strict";

const form = document.querySelector("#auditoria");
const raw = document.querySelector("#bruto");
const day = document.querySelector("#dia");
const report = document.querySelector("#relatorio");
const lines = report.querySelectorAll("p");
day.selectedIndex = new Date().getDay();

function classify(score) {
  if (score < 50) return "Risco crítico";
  else if (score < 75) return "Risco moderado";
  return "Em conformidade";
}

function schedule(index) {
  switch (index) {
    case 1:
    case 2:
    case 3:
      return "Operação regular";
    case 4:
    case 5:
      return "Fase de fechamento";
    case 0:
    case 6:
      return "Plantão ou recesso";
  }
}

function calculate() {
  const departments = ["Administração", "Vendas", "Logística"];
  departments.splice(0, 1, "Diretoria");
  departments.push("Recursos Humanos");

  const name = document.querySelector("#nome").value.trim();
  const job = "Analista de compliance";
  const year = 2024;
  const cleaned = raw.value.replace("R$", "").replace("px", "").trim().replace(",", ".");
  if (!/^(R\$\s*)?\d{1,9}([.,]\d{1,2})?\s*(px)?$/.test(raw.value.trim())) {
    raw.setCustomValidity("Digite um valor de até nove dígitos, como 4500,80.");
    raw.reportValidity();
    return false;
  }
  // Trabalhe com centavos inteiros antes de aplicar o percentual.
  let amount = Math.round(parseFloat(cleaned) * 100);
  amount *= 85;
  const cents = Math.round(amount / 100);
  const score = document.querySelector("#nota").valueAsNumber;

  lines[0].textContent = departments.join(" | ") + " · typeof → " + typeof departments;
  lines[1].textContent = name + " · " + job + " · Admissão em " + year;
  lines[2].textContent = (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  lines[3].textContent = cents > 400000 ? "Acima do limite" : "Dentro do limite";
  lines[4].textContent = score + " pontos · " + classify(score);
  lines[5].textContent = day.value + " · " + schedule(day.selectedIndex);
  return true;
}

raw.addEventListener("input", () => raw.setCustomValidity(""));
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (calculate()) report.focus();
});
calculate();
