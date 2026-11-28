import { noticias as exemplo } from "@/data/dadosExemplo";
import { ErroApi, lerComFallback, requisitar } from "./api";

export const listarNoticias = () => lerComFallback("/noticias", exemplo);

export async function buscarNoticia(id) {
  try {
    return await lerComFallback(`/noticias/${id}`);
  } catch (e) {
    if (e.status >= 400 && e.status < 500) throw e;
    const noticia = exemplo.find((n) => n.id === Number(id));
    if (!noticia) throw new ErroApi("Notícia não encontrada.", 404);
    return { dados: noticia, fallback: true };
  }
}

// Versões sem fallback, para o painel administrativo (nunca exibir dados de exemplo ao editar).
export const listarNoticiasAdmin = () =>
  requisitar("/noticias").then((dados) => ({ dados }));
export const buscarNoticiaAdmin = (id) =>
  requisitar(`/noticias/${id}`).then((dados) => ({ dados }));

export const criarNoticia = (corpo) =>
  requisitar("/noticias", { method: "POST", corpo });
export const atualizarNoticia = (id, corpo) =>
  requisitar(`/noticias/${id}`, { method: "PUT", corpo });
export const excluirNoticia = (id) =>
  requisitar(`/noticias/${id}`, { method: "DELETE" });
