"use strict";

const article = document.querySelector("#ads");
for (const element of article.querySelectorAll("*:not(br)")) {
  element.dataset.tag = "<" + element.localName + ">";
}
document.querySelector("#etiquetas").addEventListener("change", (event) => {
  article.classList.toggle("show-tags", event.target.checked);
});
