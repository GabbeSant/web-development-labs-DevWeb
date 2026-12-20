"use strict";

const cars = ["Volvo", "Ford", "BMW", "Ferrari"];
const person = { nome: "Lua", sobrenome: "Luz", idade: 25, trabalho: "Docente" };
const start = document.querySelector("#inicio");
const hide = document.querySelector("#ocultar");
start.value = "2";

function iterate() {
  const result = [];
  for (let i = Number(start.value); i < cars.length; i++) {
    result.push(cars[i]);
  }
  document.querySelector("#carros").textContent = result.join(" → ");
  let fields = "";
  for (const key in person) {
    if (hide.checked && key === "sobrenome") continue;
    fields += key + " → " + person[key] + "\n";
  }
  document.querySelector("#pessoa").textContent = fields;
}

function toCelsius(value) {
  return (5 / 9) * (value - 32);
}

function sum(...values) {
  let total = 0;
  for (const value of values) total += value;
  return total;
}

const multiply = function (a, b) {
  return a * b;
};

function check(value, onSuccess, onError) {
  if (value < 10) onSuccess(value);
  else onError(value);
}

const list = document.querySelector("#lista");
function calculate() {
  const numbers = [];
  for (const item of list.value.trim().split(/\s+/)) {
    if (!/^[+-]?\d+([.,]\d+)?$/.test(item)) {
      list.setCustomValidity("Use números separados por espaços, como 1 2 3.");
      list.reportValidity();
      return;
    }
    numbers.push(Number(item.replace(",", ".")));
  }
  const fahrenheit = document.querySelector("#temp").valueAsNumber;
  const input = document.querySelector("#entrada").valueAsNumber;
  const output = document.querySelector("#calculos");
  output.textContent = fahrenheit + " °F → " + toCelsius(fahrenheit).toFixed(2) + " °C\n";
  output.textContent += "Soma → " + Number(sum(...numbers).toPrecision(15)) + "\n";
  check(input,
    (n) => { output.textContent += "Sucesso · " + n + " < 10"; },
    (n) => { output.textContent += "Erro · " + n + " ≥ 10"; }
  );
  if (numbers.length >= 2) {
    const product = multiply(numbers[0], numbers[1]);
    output.textContent += "\nProduto dos dois primeiros → " + Number(product.toPrecision(15));
  }
}

start.addEventListener("change", iterate);
hide.addEventListener("change", iterate);
list.addEventListener("input", () => list.setCustomValidity(""));
document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
  calculate();
});
iterate();
calculate();
