"use client";

import { Estado } from "@/components/Estados/Estados";
import PageHero from "@/components/PageHero/PageHero";
import { useCarregar } from "@/hooks/useCarregar";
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
              <p className={styles.dica}>
                Toque em um item para abrir ou fechar os detalhes.
              </p>
              <div className={styles.lista}>
                {lista.map((e, i) => (
                  <details key={e.id} className={styles.item} open={i === 0}>
                    <summary>
                      <span className={styles.num}>{romano(e.numero)}</span>
                      <span className={styles.titulo}>{e.titulo}</span>
                      <span className={styles.mais} aria-hidden="true" />
                    </summary>
                    <p>{e.descricao}</p>
                  </details>
                ))}
              </div>
            </>
          )}
        </Estado>
      </section>
    </>
  );
}
