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

/*------ Menu ganha cor quando fazemos scroll -----*/
const cabecalho = document.getElementById("cabecalho");

window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    cabecalho.classList.add("com-fundo");
  } else {
    cabecalho.classList.remove("com-fundo");
  }
});

/*------ Mostrar e esconder informacao -----*/
let botao = document.getElementById("botao-info");
let caixa = document.getElementById("nota-info");

if (botao) {
  botao.onclick = function () {
    if (caixa.hidden == true) {
      caixa.hidden = false;
      botao.textContent = "Ocultar informação";
    } else {
      caixa.hidden = true;
      botao.textContent = "Mostrar informação";
    }
  };
}

/*------ Formulario de contactos -----*/
let formulario = document.getElementById("form-contacto");
let aviso = document.getElementById("mensagem-form");

if (formulario) {
  formulario.onsubmit = function (evento) {
    evento.preventDefault();   // a pagina nao recarrega
    aviso.textContent = "Demonstração concluída. A mensagem não foi enviada.";
    aviso.hidden = false;
    formulario.reset();
  };
}