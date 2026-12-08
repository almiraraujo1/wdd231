// enviado.js
// Mostra na página os dados que o usuário preencheu no formulário.
// Com method="get", o formulário coloca as respostas na URL (?nome=...&email=...)

const aviso = document.querySelector("#aviso");
const resumo = document.querySelector("#resumo");

// URLSearchParams lê os parâmetros que vieram na URL
const parametros = new URLSearchParams(window.location.search);

// Cada item da lista tem: [texto que aparece na tela, name do campo no formulário]
const campos = [
  ["Nome", "nome"],
  ["E-mail", "email"],
  ["Telefone", "telefone"],
  ["CEP", "cep"],
  ["Bairro", "bairro"],
  ["Cidade", "cidade"],
  ["Estado", "uf"],
  ["Turma de interesse", "interesse"],
  ["Mensagem", "mensagem"],
];

// Se a URL não tem parâmetros, a pessoa abriu a página sem usar o formulário
if (!parametros.has("nome")) {
  aviso.textContent = "Nenhum dado foi recebido. Use o formulário da página Contato.";
} else {
  aviso.textContent = "Obrigado pelo contato! Confira os dados que você enviou:";

  // forEach passa por cada campo da lista
  campos.forEach(([titulo, nome]) => {
    // Se um campo opcional (como o telefone) não foi preenchido, escrevo "Não informado"
    const valor = parametros.get(nome) || "Não informado";

    // Crio os elementos e uso textContent (mais seguro do que innerHTML para dados digitados)
    const dt = document.createElement("dt");
    dt.textContent = titulo;

    const dd = document.createElement("dd");
    dd.textContent = valor;

    resumo.append(dt, dd);
  });
}
