// Descobre o nome da página aberta (ex: "sobre.html")
const paginaAtual = location.pathname.split("/").pop() || "index.html";

// Apanha todos os links do menu, menos o do logótipo
const links = document.querySelectorAll(".menu a:not(.logotipo)");

// Para cada link, vê se aponta para a página aberta
links.forEach(function (link) {
  if (link.getAttribute("href") === paginaAtual) {
    link.setAttribute("aria-current", "page");
  }
});