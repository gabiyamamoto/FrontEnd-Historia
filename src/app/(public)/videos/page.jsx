"use client";

import { Estado } from "@/components/Estados/Estados";
import PageHero from "@/components/PageHero/PageHero";
import { useCarregar } from "@/hooks/useCarregar";
import { listarVideos } from "@/services/conteudoService";
import styles from "./Videos.module.css";

export default function Videos() {
  const estado = useCarregar(listarVideos);
  return (
    <>
      <PageHero
        etiqueta="Vídeos"
        titulo="Vídeos educativos"
        texto="Conteúdos audiovisuais de acesso público para complementar seus estudos."
        cor="bordo"
      />
      <section className={`container ${styles.secao}`}>
        <Estado estado={estado}>
          {(lista) => (
            <div className={styles.grade}>
              {lista.map((v, i) => (
                <article
                  key={v.id}
                  className={`${styles.card} ${i === 0 ? styles.destaque : ""}`}
                >
                  <div className={styles.player}>
                    <iframe
                      src={v.url}
                      title={v.titulo}
                      loading="lazy"
                      allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <h3>{v.titulo}</h3>
                  <p>{v.descricao}</p>
                  <p className={styles.fonte}>
                    {v.categoria} · Fonte: {v.fonte}
                  </p>
                </article>
              ))}
            </div>
          )}
        </Estado>
      </section>
    </>
  );
}
