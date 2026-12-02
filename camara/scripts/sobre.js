// Esse arquivo só é usado na página sobre.html

// Importar a lista de lugares que está no arquivo .mjs
import { lugares } from "../dados/lugares.mjs";

// =====================================================
// MENSAGEM DE VISITA (localStorage)
// =====================================================

const mensagem = document.querySelector("#mensagem-visita");
const textoVisita = document.querySelector("#texto-visita");
const botaoFecharMensagem = document.querySelector("#fechar-mensagem");

const chaveVisita = "camara-ultima-visita";

// Pulo do Gato: Calculo de um dia em milissegundos = 1000 ms * 60 s * 60 min * 24 h
const msPorDia = 86400000;

const agora = Date.now();

// Buscar a data da última visita (se nunca visitou, vira 0)
const ultimaVisita = Number(localStorage.getItem(chaveVisita));

if (!ultimaVisita) {
  // Primeira Visita
  textoVisita.textContent = "Boas-vindas! Entre em contato conosco caso tenha alguma dúvida.";
} else {
  // Quantos dias se passaram (Math.floor deixa só o número inteiro)
  const dias = Math.floor((agora - ultimaVisita) / msPorDia);

  if (dias < 1) {
    textoVisita.textContent = "Já voltou? Que legal!";
  } else if (dias === 1) {
    textoVisita.textContent = "Seu último acesso foi há 1 dia.";
  } else {
    textoVisita.textContent = `Seu último acesso foi há ${dias} dias.`;
  }
}

// Guardar a data de agora para a próxima visita
localStorage.setItem(chaveVisita, agora);

botaoFecharMensagem.addEventListener("click", () => {
  mensagem.hidden = true;
});

// =====================================================
// CARTÕES DOS LUGARES
// =====================================================

const galeria = document.querySelector("#galeria");
const modal = document.querySelector("#modal-lugar");
const modalTitulo = document.querySelector("#modal-lugar-titulo");
const modalTexto = document.querySelector("#modal-lugar-texto");
const botaoFecharModal = document.querySelector("#fechar-modal-lugar");

// Abrir a janela com mais informações do lugar
function abrirModal(lugar) {
  modalTitulo.textContent = lugar.nome;
  modalTexto.textContent = lugar.detalhes;
  modal.showModal();
}

// Criar um cartão para cada lugar da lista
function mostrarLugares() {
  
  galeria.innerHTML = "";

  lugares.forEach((lugar) => {
    const cartao = document.createElement("article");
    cartao.classList.add("sobre-cartao");

    // Pulo do Gato: Loading="lazy" deixa as imagens fora da tela carregarem só quando precisar
    cartao.innerHTML = `
      <h2>${lugar.nome}</h2>
      <figure>
        <img src="imagens/${lugar.imagem}" alt="Foto de ${lugar.nome}, em Caucaia" width="300" height="200" loading="lazy">
      </figure>
      <address>${lugar.endereco}</address>
      <p>${lugar.descricao}</p>
      <button type="button" class="botao-saiba-mais" aria-label="Saiba mais sobre ${lugar.nome}">Saiba mais</button>
    `;

    // Quando clicar no botão, abre a janela desse lugar
    const botao = cartao.querySelector(".botao-saiba-mais");
    botao.addEventListener("click", () => {
      abrirModal(lugar);
    });

    galeria.appendChild(cartao);
  });
}

// Botão "Fechar" da janela
botaoFecharModal.addEventListener("click", () => {
  modal.close();
});

// Chamar a função quando a página abre
mostrarLugares();
