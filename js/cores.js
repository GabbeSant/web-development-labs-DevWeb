"use strict";

const color = document.querySelector("#cor");
const opacity = document.querySelector("#opacidade");
const swatch = document.querySelector("#amostra");
const pattern = document.querySelector("#fundo");
const repeat = document.querySelector("#repetir");
const position = document.querySelector("#posicao");

// A matiz depende do canal dominante. Cinzas têm saturação zero.
function rgbToHsl(red, green, blue) {
  const [r, g, b] = [red / 255, green / 255, blue / 255];
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const range = max - min;
  const light = (max + min) / 2;
  let hue = 0;
  let saturation = 0;
  if (range > 0) {
    saturation = range / (1 - Math.abs(2 * light - 1));
    if (max === r) hue = (g - b) / range;
    else if (max === g) hue = 2 + (b - r) / range;
    else hue = 4 + (r - g) / range;
  }
  return [Math.round((hue * 60 + 360) % 360), Math.round(saturation * 100), Math.round(light * 100)];
}

function paint() {
  const hex = color.value;
  const rgb = hex.slice(1).match(/../g).map((pair) => parseInt(pair, 16));
  const [h, s, l] = rgbToHsl(...rgb);
  const alpha = Number(opacity.value) / 100;
  const rgba = "rgba(" + rgb.join(", ") + ", " + alpha + ")";
  const hexa = hex + Math.round(alpha * 255).toString(16).padStart(2, "0");
  swatch.style.backgroundColor = rgba;
  swatch.dataset.pattern = pattern.value;
  repeat.disabled = position.disabled = pattern.value !== "dots";
  swatch.style.backgroundRepeat = repeat.value;
  swatch.style.backgroundPosition = position.value;
  document.querySelector("#alpha").textContent = opacity.value;
  document.querySelector("#valores").textContent = [
    "HEX   " + hex, "HEXA  " + hexa, "RGB   rgb(" + rgb.join(", ") + ")",
    "RGBA  " + rgba, "HSL   hsl(" + h + ", " + s + "%, " + l + "%)"
  ].join("\n");
}
for (const control of [color, opacity, pattern, repeat, position]) control.addEventListener("input", paint);
paint();
