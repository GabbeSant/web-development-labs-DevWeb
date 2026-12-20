"use strict";

const cards = [...document.querySelectorAll(".card")];
const filters = [...document.querySelectorAll("[data-filter]")];
const search = document.querySelector("#busca");
const params = new URLSearchParams(location.search);
const empty = document.querySelector("#vazio");
const otherCatalog = document.querySelector(".versions a:not([aria-current])");
const destination = new URL(otherCatalog.href);

function normalize(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function filterCards(tech) {
  const words = normalize(search.value.trim()).split(/\s+/);
  const matches = cards.filter((card) => {
    const text = normalize(card.textContent + " " + card.dataset.tags);
    return words.every((word) => text.includes(word));
  });

  for (const button of filters) {
    const category = button.dataset.filter;
    const total = matches.filter((card) => !category || card.dataset.tech === category).length;
    button.querySelector("span").textContent = total;
    button.setAttribute("aria-pressed", String(tech === category));
  }

  let count = 0;
  for (const card of cards) {
    card.hidden = !matches.includes(card) || Boolean(tech && tech !== card.dataset.tech);
    if (!card.hidden) count++;
  }
  empty.hidden = count > 0;
  document.querySelector("#resultado").textContent =
    count === 1 ? "1 atividade encontrada" : count + " atividades encontradas";
  destination.search = "";
  if (tech) destination.searchParams.set("tipo", tech);
  if (search.value) destination.searchParams.set("q", search.value);
  otherCatalog.href = destination.href;
}

let selected = filters.find((button) => button.dataset.filter === params.get("tipo"))?.dataset.filter || "";
search.value = params.get("q") || "";
filterCards(selected);

function update(tech) {
  selected = tech;
  filterCards(tech);
  const url = new URL(location.href);
  url.search = destination.search;
  if (location.protocol !== "file:") history.replaceState(null, "", url);
}

filters.forEach((button) => {
  button.addEventListener("click", () => update(button.dataset.filter));
});
search.addEventListener("input", () => update(selected));
document.querySelector("#limpar").addEventListener("click", () => {
  search.value = "";
  update("");
  search.focus();
});
