"use strict";

const image = document.querySelector("#ilustracao");
const scale = document.querySelector("#escala");
const media = matchMedia("(min-width: 650px)");

function updateImage() {
  const source = media.matches ? "camadas.svg" : "labs.svg";
  document.querySelector("#fonte").textContent = "Fonte ativa · " + source;
}
media.addEventListener("change", updateImage);
updateImage();

scale.addEventListener("input", () => {
  image.style.width = scale.value + "%";
  document.querySelector("#largura").textContent = scale.value;
});

const description = document.querySelector('meta[name="description"]');
document.querySelector("#metadados").textContent = document.title + " — " + description.content;
