import { CATEGORIAS } from "./categorias";

const CAMPOS = [
  "imagem",
  "categoria",
  "titulo",
  "linhaFina",
  "autor",
  "data",
  "corpoTexto",
];

//retorna {dados} com os campos limpos ou {erro} com a mensagem
export function validarNoticia(corpo) {
  if (!corpo || typeof corpo !== "object")
    return { erro: "Corpo da requisição inválido" };

  const dados = {};
  for (const campo of CAMPOS) {
    const valor = typeof corpo[campo] === "string" ? corpo[campo].trim() : "";
    if (!valor) return { erro: `O campo "${campo} é obrigatório.` };
    dados[campo] = valor;
  }

  if (!CATEGORIAS.includes(dados.categoria))
    return {
      erro: `Categoria inválida. Use: ${CATEGORIAS.join(", ")}.`,
    };

  try {
    const url = new URL(dados.imagem);
    if (!["http:", "https:"].includes(url.protocol)) throw new Error();
  } catch {
    return { erro: "O campo 'imagem' deve ser uma URL http(s) válida." };
  }

  const data = new Date(dados.data);
  if (Number.isNaN(data.getTime()))
    return { erro: "O campo 'data' é inválido." };
  dados.data = data;

  return { dados };
}
