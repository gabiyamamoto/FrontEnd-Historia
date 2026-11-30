import { requisitar } from "./api";

export const listaQuestoes = () => requisitar("/questoes");
export const corrigirSimulado = (respostas) => requisitar("/questoes/corrigir", {method: "POST", corpo: {respostas} });