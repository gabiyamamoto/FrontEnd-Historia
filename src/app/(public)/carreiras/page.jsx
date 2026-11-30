"use client";

import { useState } from "react";
import { Estado } from "@/components/Estados/Estados";
import PageHero from "@/components/PageHero/PageHero";
import { useCarregar } from "@/hooks/useCarregar";
import { romano } from "@/lib/romano";
import { listarCarreiras } from "@/services/conteudoService";
import styles from "./Carreiras.module.css";

export default function Carreiras() {
  const estado = useCarregar(listarCarreiras);
  return (
    <>
      <PageHero
        etiqueta="Carreiras"
        titulo="Carreiras em História"
        texto="Escolha uma profissão e veja onde o conhecimento histórico faz diferença."
        cor="ambar"
      />
      <section className={`container ${styles.secao}`}>
        <Estado estado={estado}>
          {(lista) => <Explorador lista={lista} />}
        </Estado>
      </section>
    </>
  );
}

// Lista de profissões à esquerda e painel de detalhes à direita.
function Explorador({ lista }) {
  const [indice, setIndice] = useState(0);
  const c = lista[indice] ?? lista[0];

  return (
    <div className={styles.explorador}>
      <ul className={styles.lista} aria-label="Profissões">
        {lista.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              aria-pressed={i === indice}
              className={i === indice ? styles.ativa : ""}
              onClick={() => setIndice(i)}
            >
              <span className={styles.numeral}>{romano(item.numero)}</span>
              <span className={styles.nome}>{item.titulo}</span>
            </button>
          </li>
        ))}
      </ul>

      <article className={styles.detalhe}>
        <span className={styles.grande} aria-hidden="true">
          {romano(c.numero)}
        </span>
        <h2>{c.titulo}</h2>
        <p className={styles.descricao}>{c.descricao}</p>
        <div className={styles.onde}>
          <h3>Onde atua</h3>
          <p>{c.ondeAtua}</p>
        </div>
      </article>
    </div>
  );
}
