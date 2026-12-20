"use strict";

// Várias aulas podem ter sido reunidas na mesma atividade atual.
// Quando o aluno volta ao legado, reabra a aula que iniciou a comparação.
const navigation = document.querySelector(".versions");
const sourceId = new URLSearchParams(location.search).get("origem");
const origins = navigation.dataset.origins.split(" ");

if (origins.includes(sourceId)) {
  navigation.querySelector("a:not([aria-current])").href = "../legado/" + sourceId + ".html";
}
