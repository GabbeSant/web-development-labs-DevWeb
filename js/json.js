"use strict";

const operator = document.querySelector("#operador");
const result = document.querySelector("#registro");

operator.addEventListener("input", () => {
  result.textContent = "";
  operator.setCustomValidity(operator.value.trim() ? "" : "Digite um apelido.");
});
document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const time = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  result.textContent = "Entrada de " + operator.value.trim() + " às " + time + ".";
});

// O JSON fica no HTML para permitir a abertura direta do arquivo, sem fetch.
const source = document.querySelector("#produtos").textContent;
const container = document.querySelector("#ativos");
const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

function createCard(product) {
  const card = document.createElement("article");
  const title = document.createElement("h3");
  const price = document.createElement("strong");
  const details = document.createElement("details");
  const summary = document.createElement("summary");
  const info = document.createElement("p");
  title.textContent = product.nome;
  price.textContent = currency.format(product.preco);
  summary.textContent = "Ver detalhes";
  info.textContent = "ID " + product.id + " · " + product.nome;
  details.append(summary, info);
  card.append(title, price, details);
  container.append(card);
}

try {
  const products = JSON.parse(source);
  document.querySelector("#origem").textContent = JSON.stringify(products, null, 2);
  products.forEach(createCard);
} catch {
  container.textContent = "Não foi possível ler os ativos. Confira o JSON da página.";
}
