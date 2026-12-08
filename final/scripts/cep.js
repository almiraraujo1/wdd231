// cep.js
// Preenche bairro, cidade e estado do formulário a partir do CEP (API ViaCEP).

// Importo a função que faz o fetch (ela fica no dados.js)
import { buscarCep } from "./dados.js";

// Pego os campos do formulário pelo id
const campoCep = document.querySelector("#cep");
const aviso = document.querySelector("#cep-aviso");
const campoBairro = document.querySelector("#bairro");
const campoCidade = document.querySelector("#cidade");
const campoUf = document.querySelector("#uf");

// O evento "change" acontece quando a pessoa termina de digitar e sai do campo.
// A função é async porque preciso esperar (await) a resposta da API
campoCep.addEventListener("change", async () => {
  // replace com /\D/g tira tudo que não é número (por exemplo o hífen de 60000-000)
  const cep = campoCep.value.replace(/\D/g, "");

  // O CEP é opcional: se a pessoa apagou, limpo o aviso e paro por aqui
  if (cep === "") {
    aviso.textContent = "";
    return;
  }

  // Um CEP válido tem 8 números
  if (cep.length !== 8) {
    aviso.textContent = "Digite um CEP com 8 números.";
    return;
  }

  aviso.textContent = "Buscando o CEP...";

  const endereco = await buscarCep(cep);

  // Se veio null, o CEP não existe ou a API não respondeu
  if (endereco === null) {
    aviso.textContent = "Não foi possível encontrar esse CEP. Preencha os campos abaixo manualmente.";
    return;
  }

  // Coloco os dados da API nos campos. A ViaCEP chama a cidade de "localidade"
  campoBairro.value = endereco.bairro;
  campoCidade.value = endereco.localidade;
  campoUf.value = endereco.uf;
  aviso.textContent = "Endereço preenchido. Confira os dados.";
});
