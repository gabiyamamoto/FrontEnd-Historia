"use client";

import Link from "next/link";
import { use } from "react";
import { Estado } from "@/components/Estados/Estados";
import Faixa from "@/components/Faixa/Faixa";
import { useCarregar } from "@/hooks/useCarregar";
import { formatarData } from "@/lib/formatar";
import { buscarNoticia } from "@/services/noticiasService";
import styles from "./Noticia.module.css";

export default function NoticiaDetalhe({ params }) {
  const { id } = use(params);
  const estado = useCarregar(() => buscarNoticia(id), [id]);

  return (
    <div className={`container ${styles.pagina}`}>
      <nav className={styles.migalhas} aria-label="Você está em">
        <Link href="/">Início</Link> / <Link href="/noticias">Notícias</Link>
      </nav>
      <Estado estado={estado}>
        {(n) => (
          <article className={styles.artigo}>
            <span className={styles.categoria}>{n.categoria}</span>
            <h1 data-cy="noticia-titulo">{n.titulo}</h1>
            <p className={styles.linhaFina} data-cy="noticia-linha-fina">
              {n.linhaFina}
            </p>
            <p className={styles.meta}>
              {formatarData(n.data)} ·{" "}
              <span data-cy="noticia-autor">{n.autor}</span>
            </p>
            <Faixa tipo="meandro" className={styles.greca} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.imagem} src={n.imagem} alt="" />
            <div className={styles.texto} data-cy="noticia-corpo">
              {n.corpoTexto.split("\n\n").map((p, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: parágrafos estáticos, sem reordenação
                <p key={i}>{p}</p>
              ))}
            </div>
            <Link href="/noticias" className={styles.voltar}>
              ← Voltar para notícias
            </Link>
          </article>
        )}
      </Estado>
    </div>
  );
}
