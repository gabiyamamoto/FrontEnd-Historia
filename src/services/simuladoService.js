import { requisitar } from "./api";

export const listarQuestoes = () => requisitar("/questoes");
export const corrigirSimulado = (respostas) => requisitar("/questoes/corrigir", {method: "POST", corpo: {respostas} });