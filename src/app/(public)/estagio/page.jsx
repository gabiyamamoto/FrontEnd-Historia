"use client";

import Aparecer from "@/components/Aparecer/Aparecer";
import { Estado } from "@/components/Estados/Estados";
import PageHero from "@/components/PageHero/PageHero";
import { useCarregar } from "@/hooks/useCarregar";
import { PINTURAS } from "@/lib/pinturas";
import { romano } from "@/lib/romano";
import { listarEstagio } from "@/services/conteudoService";
import styles from "./Estagio.module.css";

export default function Estagio() {
  const estado = useCarregar(listarEstagio);
  return (
    <>
      <PageHero
        etiqueta="Estágio"
        titulo="Estágio"
        texto="Orientações para os estudantes dos cursos do SENAI Valinhos."
        cor="turquesa"
      />
      <section className={`container ${styles.secao}`}>
        <Estado estado={estado}>
          {(lista) => (
            <>
              <div className={styles.galeria}>
                {[3, 1, 0].map((n, i) => (
                  <Aparecer
                    key={PINTURAS[n].src}
                    as="figure"
                    atraso={i * 120}
                    className={styles.foto}
                  >
                    {/* biome-ignore lint/performance/noImgElement: imagem estática local */}
                    <img src={PINTURAS[n].src} alt={PINTURAS[n].titulo} />
                    <figcaption>{PINTURAS[n].titulo}</figcaption>
                  </Aparecer>
                ))}
              </div>
              <p className={styles.dica}>
                Toque em um item para abrir ou fechar os detalhes.
              </p>
              <div className={styles.lista}>
                {lista.map((e, i) => (
                  <Aparecer key={e.id} atraso={i * 80}>
                    <details className={styles.item} open={i === 0}>
                      <summary>
                        <span className={styles.num}>{romano(e.numero)}</span>
                        <span className={styles.titulo}>{e.titulo}</span>
                        <span className={styles.mais} aria-hidden="true" />
                      </summary>
                      <p>{e.descricao}</p>
                    </details>
                  </Aparecer>
                ))}
              </div>
            </>
          )}
        </Estado>
      </section>
    </>
  );
}