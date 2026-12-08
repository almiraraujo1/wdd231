// dados.js
// Busca as turmas no arquivo JSON usando a Fetch API.

// async diz que a função é assíncrona (precisa esperar a resposta chegar)
export async function buscarTurmas() {
  // try...catch: se der algum erro, o site não quebra, cai no catch
  try {
    // await espera o fetch terminar de buscar o arquivo
    const resposta = await fetch("dados/turmas.json");

    // resposta.ok é falso quando o arquivo não foi encontrado (erro 404, por exemplo)
    if (!resposta.ok) {
      throw new Error(`Erro ${resposta.status} ao buscar as turmas`);
    }

    // Transformo a resposta em objetos do JavaScript (lista de turmas)
    const turmas = await resposta.json();
    return turmas;
  } catch (erro) {
    // Mostro o erro no console para eu conseguir ver o que aconteceu
    console.error(erro);
    // Devolvo uma lista vazia para quem chamou a função tratar o problema
    return [];
  }
}

// Busca o endereço de um CEP na API ViaCEP (API pública e gratuita, não precisa de chave).
// Ela devolve um objeto com logradouro, bairro, localidade (cidade) e uf (estado).
export async function buscarCep(cep) {
  try {
    // Template literal para colocar o CEP dentro do endereço da API
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    if (!resposta.ok) {
      throw new Error(`Erro ${resposta.status} ao buscar o CEP`);
    }

    const endereco = await resposta.json();

    // Quando o CEP tem 8 números mas não existe, a ViaCEP responde { "erro": true }
    if (endereco.erro) {
      return null;
    }

    return endereco;
  } catch (erro) {
    console.error(erro);
    // null significa "não consegui buscar"; quem chamou a função mostra o aviso
    return null;
  }
}
