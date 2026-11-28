import axios from "axios";

// Ponto único de comunicação com a API (Axios). Todos os serviços passam por aqui.
export class ErroApi extends Error {
  constructor(mensagem, status) {
    super(mensagem);
    this.status = status;
  }
}

export async function requisitar(caminho, opcoes = {}) {
  const { corpo, method = "GET" } = opcoes;
  try {
    const resposta = await axios({
      url: `/api${caminho}`,
      method,
      data: corpo,
    });
    if (resposta.status === 204) return null;
    if (!resposta.data?.sucesso)
      throw new ErroApi(
        resposta.data?.mensagem || "Ocorreu um erro.",
        resposta.status,
      );
    return resposta.data.dados;
  } catch (e) {
    if (e instanceof ErroApi) throw e;
    if (!e.response)
      throw new ErroApi("Não foi possível conectar ao servidor.", 0);
    throw new ErroApi(
      e.response.data?.mensagem || "Ocorreu um erro.",
      e.response.status,
    );
  }
}

// Leitura com fallback: usa dadosExemplo somente se a consulta falhar (nunca em escrita).
// Erros 4xx (ex.: 404) são repassados, pois não são falha de consulta.
export async function lerComFallback(caminho, fallback) {
  try {
    return { dados: await requisitar(caminho), fallback: false };
  } catch (e) {
    if (e.status >= 400 && e.status < 500) throw e;
    if (fallback === undefined) throw e;
    return { dados: fallback, fallback: true };
  }
}
