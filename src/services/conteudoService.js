import {
  carreiras,
  cursosTecnicos,
  dicas,
  estagio,
  integrantes,
  videos,
} from "@/data/dadosExemplo";

import { lerComFallback } from "./api";

const dicasDoTipo = (tipo) => dicas.filter((d) => d.tipo === tipo);

export const listarCarreiras = () => lerComFallback("/carreiras", carreiras);
export const listarCursos = () =>
  lerComFallback("/historia-cursos", cursosTecnicos);
export const listarEstagio = () => lerComFallback("/estagio", estagio);
export const listarVideos = () => lerComFallback("/videos", videos);
export const listarIntegrantes = () =>
  lerComFallback("/integrantes", integrantes);

const dicasPorAba = {
  comoEstudar: () =>
    lerComFallback("/dicas/como-estudar", dicasDoTipo("COMO_ESTUDAR")),
  aprendizagem: () =>
    lerComFallback("/dicas/aprendizagem", dicasDoTipo("APRENDIZAGEM")),
  vestibulares: () =>
    lerComFallback("/dicas/vestibulares", dicasDoTipo("VESTIBULARES")),
};

export const listarDicas = Object.assign(
  (aba) => dicasPorAba[aba](),
  dicasPorAba,
);
