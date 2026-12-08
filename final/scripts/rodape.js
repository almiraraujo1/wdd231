// rodape.js
// Escreve o ano atual e a data da última modificação no rodapé.

export function mostrarDatas() {
  const ano = document.querySelector("#ano");
  const modificado = document.querySelector("#ultima-modificacao");

  // new Date().getFullYear() devolve o ano de hoje
  ano.textContent = new Date().getFullYear();

  // document.lastModified é a data em que o arquivo da página foi alterado.
  // Uso template literal (crase) para juntar o texto com a data
  modificado.textContent = `Última modificação: ${document.lastModified}`;
}
