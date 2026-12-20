"use strict";

document.querySelector("#virar").addEventListener("change", (event) => {
  document.querySelector("#horizontal").hidden = event.target.checked;
  document.querySelector("#vertical").hidden = !event.target.checked;
});
