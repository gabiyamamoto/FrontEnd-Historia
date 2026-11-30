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
        return { erro: "Corpo da requisição inválido" }
}