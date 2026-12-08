// turmas.js
// Mostra as turmas na página, filtra por nível, guarda o filtro no
// localStorage e abre os detalhes em uma janela modal.

// Importo a função que busca os dados (módulo ES)
import { buscarTurmas } from "./dados.js";

// ---------- Elementos da página (seleciono com querySelector) ----------
const lista = document.querySelector("#lista-turmas");
const botoesFiltro = document.querySelectorAll(".filtro");
const contador = document.querySelector("#contador");
const mensagem = document.querySelector("#mensagem");
const modal = document.querySelector("#modal-turma");
const modalConteudo = document.querySelector("#modal-conteudo");
const botaoFechar = document.querySelector("#modal-fechar");

// Lista com os níveis que existem nos botões
const niveisValidos = ["Todas", "Iniciante", "Intermediário", "Avançado"];

// Aqui vou guardar todas as turmas que vieram do JSON
let todasAsTurmas = [];

// ---------- Mostrar os cartões ----------
function mostrarTurmas(turmas) {
  // map transforma cada turma em um pedaço de HTML (template literal com crase).
  // join("") junta todos os pedaços em um texto só
  lista.innerHTML = turmas
    .map(
      (turma) => `
      <li class="cartao">
        <h2>${turma.nome}</h2>
        <p class="nivel">${turma.nivel}</p>
        <p><strong>Dias:</strong> ${turma.dias}</p>
        <p><strong>Horário:</strong> ${turma.horario}</p>
        <p><strong>Instrutor:</strong> ${turma.instrutor}</p>
        <button type="button" class="botao" data-id="${turma.id}" aria-label="Ver detalhes da turma ${turma.nome}">Ver detalhes</button>
      </li>`
    )
    .join("");

  contador.textContent = `Mostrando ${turmas.length} turmas`;
}

// ---------- Filtrar por nível ----------
function filtrar(nivel) {
  let turmasFiltradas = todasAsTurmas;

  // Se não for "Todas", uso o método filter para ficar só com o nível escolhido
  if (nivel !== "Todas") {
    turmasFiltradas = todasAsTurmas.filter((turma) => turma.nivel === nivel);
  }

  mostrarTurmas(turmasFiltradas);

  // localStorage guarda o filtro no navegador, então ele continua salvo ao recarregar a página
  localStorage.setItem("filtroTurmas", nivel);

  // Mudo o aria-pressed dos botões: só o botão do nível escolhido fica "true"
  botoesFiltro.forEach((botao) => {
    botao.setAttribute("aria-pressed", botao.dataset.nivel === nivel);
  });
}

// ---------- Janela modal ----------
function abrirModal(turma) {
  modalConteudo.innerHTML = `
    <h2 id="modal-titulo">${turma.nome}</h2>
    <p class="nivel">${turma.nivel}</p>
    <p>${turma.descricao}</p>
    <ul>
      <li><strong>Dias:</strong> ${turma.dias}</li>
      <li><strong>Horário:</strong> ${turma.horario}</li>
      <li><strong>Instrutor:</strong> ${turma.instrutor}</li>
      <li><strong>Vagas disponíveis:</strong> ${turma.vagas}</li>
    </ul>
    <p><a href="contato.html">Falar com a academia</a></p>`;

  // showModal() abre o dialog por cima da página e já prende o foco dentro dele
  modal.showModal();
}

// ---------- Eventos ----------
// Clique nos botões de filtro
botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => filtrar(botao.dataset.nivel));
});

// Um clique só na lista inteira: descubro qual botão "Ver detalhes" foi clicado
lista.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button[data-id]");

  // Se não clicou em um botão de detalhes, não faço nada
  if (!botao) {
    return;
  }

  // find procura a turma que tem o mesmo id do botão
  const turma = todasAsTurmas.find((item) => item.id === Number(botao.dataset.id));
  abrirModal(turma);
});

// Botão de fechar o modal
botaoFechar.addEventListener("click", () => modal.close());

// ---------- Começo ----------
async function iniciar() {
  todasAsTurmas = await buscarTurmas();

  // Se a lista veio vazia, é porque deu erro ao buscar os dados
  if (todasAsTurmas.length === 0) {
    mensagem.textContent = "Não foi possível carregar as turmas agora. Tente novamente mais tarde.";
    return;
  }

  // Leio o filtro salvo no localStorage. Se não tiver nada (ou for inválido), uso "Todas"
  const filtroSalvo = localStorage.getItem("filtroTurmas");
  const nivelInicial = niveisValidos.includes(filtroSalvo) ? filtroSalvo : "Todas";

  filtrar(nivelInicial);
}

iniciar();
