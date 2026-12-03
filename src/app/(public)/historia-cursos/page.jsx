"use client";

import Aparecer from "@/components/Aparecer/Aparecer";
import { Estado } from "@/components/Estados/Estados";
import PageHero from "@/components/PageHero/PageHero";
import { useCarregar } from "@/hooks/useCarregar";
import { PINTURAS } from "@/lib/pinturas";
import { romano } from "@/lib/romano";
import { listarCursos } from "@/services/conteudoService";
import styles from "./HistoriaCursos.module.css";

export default function HistoriaCursos() {
  const estado = useCarregar(listarCursos);
  return (
    <>
      <PageHero
        etiqueta="SENAI"
        titulo="História nos cursos técnicos"
        texto="Como o passado ajuda a entender a sua área de formação."
        cor="bordo"
      />
      <section className={`container ${styles.secao}`}>
        <Estado estado={estado}>
          {(lista) => (
            <ol className={styles.linha}>
              {lista.map((c, i) => {
                const pintura = PINTURAS[i % PINTURAS.length];
                const lado = i % 2 ? "direita" : "esquerda";
                return (
                  <li key={c.id} className={styles.item}>
                    <span className={styles.marco}>{romano(c.numero)}</span>
                    <Aparecer lado={lado} className={styles.cartao}>
                      <h3>{c.nome}</h3>
                      <p>{c.descricao}</p>
                    </Aparecer>
                    <Aparecer
                      as="figure"
                      lado={i % 2 ? "esquerda" : "direita"}
                      atraso={150}
                      className={styles.figura}
                    >
                      {/* biome-ignore lint/performance/noImgElement: imagem estática local */}
                      <img src={pintura.src} alt={pintura.titulo} />
                      <figcaption>
                        {pintura.titulo} · {pintura.autor}
                      </figcaption>
                    </Aparecer>
                  </li>
                );
              })}
            </ol>
          )}
        </Estado>
      </section>
    </>
  );
}