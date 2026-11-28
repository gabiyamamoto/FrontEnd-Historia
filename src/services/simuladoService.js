import { requisitar } from "./api";

// Sem fallback: o simulado depende do gabarito no servidor.
export const listarQuestoes = () => requisitar("/questoes");
export const corrigirSimulado = (respostas) =>
  requisitar("/questoes/corrigir", { method: "POST", corpo: { respostas } });
