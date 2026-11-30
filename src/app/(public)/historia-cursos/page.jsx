"use client";

import { Estado } from "@/components/Estados/Estados";
import PageHero from "@/components/PageHero/PageHero";
import { useCarregar } from "@/hooks/useCarregar";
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
              {lista.map((c) => (
                <li key={c.id} className={styles.item}>
                  <span className={styles.marco}>{romano(c.numero)}</span>
                  <div className={styles.cartao}>
                    <h3>{c.nome}</h3>
                    <p>{c.descricao}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </Estado>
      </section>
    </>
  );
}
