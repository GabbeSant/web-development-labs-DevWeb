"use strict";

// As fontes são texto estático das aulas. Somente uma cópia é preparada para exibição.
const views = document.querySelectorAll(".views button");
const restart = document.querySelector("#reiniciar");
const screenArea = document.querySelector("#tela");
const statusArea = document.querySelector("#aviso");
const operands = document.querySelector("#operandos");
const fit = document.querySelector("#ajustar");
const exercise = document.querySelector("[data-exercise]").dataset.exercise;

function displayPanel(id) {
  for (const button of views) {
    const target = button.getAttribute("aria-controls");
    button.setAttribute("aria-pressed", String(target === id));
    document.getElementById(target).hidden = target !== id;
  }
  restart.hidden = id !== "resultado";
}

function showMessage(text, error = false) {
  statusArea.textContent = text;
  statusArea.toggleAttribute("data-error", error);
  statusArea.hidden = !text;
  // Só revele respostas a ações do visitante, sem rolar a página ao iniciar a aula.
  if (text && (exercise === "json" || exercise === "formularios")) {
    statusArea.scrollIntoView({ block: "nearest" });
  }
}

function externalLink(url, label) {
  const link = document.createElement("a");
  link.href = url;
  link.textContent = label + " ↗";
  link.title = "Abrir em nova aba";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.style.cssText = "display:inline-block;padding:12px;text-decoration:underline;overflow-wrap:anywhere";
  return link;
}

// Um template permite trocar os endereços externos antes que o navegador faça requisições.
function prepareMedia(content) {
  content.querySelectorAll("source").forEach((element) => element.remove());
  for (const video of content.querySelectorAll("iframe")) {
    const id = video.getAttribute("src").split("/embed/")[1].split("?")[0];
    video.replaceWith(externalLink("https://www.youtube.com/watch?v=" + id, "Abrir no YouTube"));
  }
  for (const image of content.querySelectorAll("img")) {
    const src = image.getAttribute("src");
    if (src.includes("CAMINHO ERRADO")) {
      image.replaceWith("Imagem indisponível · " + image.alt);
    } else if (src.includes("placehold.co")) {
      const square = document.createElement("div");
      square.style.cssText = "display:grid;place-items:center;width:200px;height:200px;margin:auto;background:#ddd";
      square.textContent = "200 × 200";
      image.replaceWith(square);
    } else if (src.startsWith("https:")) {
      const name = src.includes("wikimedia") ? "Logo do SENAI" : src.split("/").pop().replace(".gif", "");
      image.replaceWith(externalLink(src, "Ver mídia · " + name));
    } else {
      image.src = src.replace("Sonic Romantico", "sonic-romantico").replaceAll("_", "-");
      if (src.endsWith(".gif") && matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const originalLink = image.closest("a");
        if (originalLink) originalLink.textContent = "Abrir link da imagem ↗";
        else image.replaceWith(externalLink(image.getAttribute("src"), "Ver GIF local"));
      }
    }
  }
  for (const link of content.querySelectorAll("a")) {
    const href = link.getAttribute("href");
    if (!href) {
      link.removeAttribute("href");
    } else if (href.startsWith("https:")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else if (!link.hasAttribute("target")) {
      link.dataset.page = href.endsWith("contatos/index.html") || href.endsWith("contato/index.html")
        ? "contato" : "html";
      link.href = "#";
    }
  }
}

function makePreview(page) {
  const source = document.getElementById(page).textContent;
  const body = document.createElement("template");
  body.innerHTML = source.split(/<body[^>]*>/i).slice(1).join("").replace(/<\/body>|<\/html>/gi, "");
  prepareMedia(body.content);

  const css = document.getElementById("css")?.textContent || "";
  const script = document.getElementById("js")?.textContent || "";
  for (const external of body.content.querySelectorAll("script[src]")) {
    external.removeAttribute("src");
    external.textContent = script;
  }
  // A primeira aula de CSS também possuía uma folha interna no head.
  const internal = source.match(/<style>[\s\S]*?<\/style>/i)?.[0] || "";
  const styles = page === "html" ? css.replaceAll("../images/", "images/").replaceAll("gradient_bg", "gradient-bg") : "";
  const originalBody = source.match(/<body[^>]*>/i)[0];
  return [
    "<!doctype html><html lang='pt-BR'><head><meta charset='utf-8'>",
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src \'self\' file:; style-src \'self\' file: \'unsafe-inline\'; script-src \'unsafe-inline\'; form-action \'none\'">',
    "<title>Prévia do exercício</title>",
    "<style>" + styles + "</style>", internal,
    fit ? '<link rel="stylesheet" href="../css/previa.css">' : "",
    "<script>parent.prepareExercise(window)</script>",
    "</head>", originalBody, body.innerHTML, "</body></html>"
  ].join("\n");
}

// A ponte atua só na prévia. Não edita os arquivos mostrados nas abas de código.
function prepareExercise(preview) {
  if (fit?.checked) preview.document.documentElement.dataset.fit = exercise;
  const entries = [...document.querySelectorAll("#operandos input")].map((input) => input.value);
  preview.prompt = () => entries.shift();
  preview.alert = (message) => showMessage(message);
  preview.addEventListener("error", (event) => {
    if (exercise === "lacos-inicial" && event.message.includes("funcSucesso")) {
      event.preventDefault();
      showMessage("Erro da primeira versão · " + event.error.message, true);
    }
  });
  preview.document.addEventListener("submit", (event) => {
    event.preventDefault();
    showMessage("Envio simulado. Os dados permaneceram neste navegador.");
  });
  preview.document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-page]");
    if (!link) return;
    event.preventDefault();
    render(link.dataset.page);
  });
}

function render(page = "html") {
  showMessage("");
  const frame = document.createElement("iframe");
  frame.title = "Exercício de aula · " + document.querySelector("h1").textContent;
  frame.srcdoc = makePreview(page);
  screenArea.replaceChildren(frame);
}

for (const button of views) {
  button.addEventListener("click", () => displayPanel(button.getAttribute("aria-controls")));
}

restart.addEventListener("click", () => {
  operands?.reset();
  render();
});
fit?.addEventListener("change", () => {
  const root = screenArea.querySelector("iframe").contentDocument.documentElement;
  if (fit.checked) root.dataset.fit = exercise;
  else delete root.dataset.fit;
});
operands?.addEventListener("submit", (event) => {
  event.preventDefault();
  render();
});
render();
