// menu.js
// Cuida do menu hambúrguer nas telas pequenas.

// "export" deixa essa função disponível para outros arquivos (módulos ES)
export function iniciarMenu() {
  // Aqui eu pego o botão e a lista de links pelo id (querySelector)
  const botao = document.querySelector("#menu-botao");
  const menu = document.querySelector("#menu-principal");

  // Quando clicar no botão, eu abro ou fecho o menu
  botao.addEventListener("click", () => {
    // toggle liga a classe "aberto" se ela não existe e tira se ela já existe.
    // O resultado (true ou false) fica guardado na variável "aberto"
    const aberto = menu.classList.toggle("aberto");

    // Atualizo o aria-expanded para os leitores de tela saberem se o menu está aberto
    botao.setAttribute("aria-expanded", aberto);

    // Troco o desenho e o texto do botão: ✕ quando está aberto, ☰ quando está fechado
    botao.textContent = aberto ? "✕" : "☰";
    botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
}
