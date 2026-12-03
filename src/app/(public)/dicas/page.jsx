"use client";

import { useState } from "react";
import { Estado } from "@/components/Estados/Estados";
import PageHero from "@/components/PageHero/PageHero";
import { useCarregar } from "@/hooks/useCarregar";
import { listarDicas } from "@/services/conteudoService";
import styles from "./Dicas.module.css";

const ABAS = [
  { chave: "comoEstudar", rotulo: "Como estudar", cor: "var(--salvia)" },
  { chave: "aprendizagem", rotulo: "Aprendizagem", cor: "var(--turquesa)" },
  { chave: "vestibulares", rotulo: "Vestibulares", cor: "var(--ambar)" },
];

export default function Dicas() {
  const [aba, setAba] = useState("comoEstudar");
  const estado = useCarregar(() => listarDicas(aba), [aba]);
  const cor = ABAS.find((a) => a.chave === aba).cor;

  return (
    <>
      <PageHero
        etiqueta="Dicas"
        titulo="Estude História melhor"
        texto="Estratégias para estudar com mais eficiência."
        cor="turquesa"
      />
      <section className={`container ${styles.secao}`}>
        <div className={styles.abas} role="tablist">
          {ABAS.map((a) => (
            <button
              key={a.chave}
              type="button"
              role="tab"
              aria-selected={aba === a.chave}
              className={aba === a.chave ? styles.ativa : ""}
              style={aba === a.chave ? { background: a.cor } : undefined}
              onClick={() => setAba(a.chave)}
            >
              {a.rotulo}
            </button>
          ))}
        </div>
        <Estado estado={estado}>
          {(lista) => (
            <ol className={styles.lista} style={{ "--cor": cor }}>
              {lista.map((d, i) => (
                <li key={d.id} style={{ "--i": i }}>
                  <span className={styles.num}>{d.numero}</span>
                  <div>
                    <h3>{d.nome}</h3>
                    <p>{d.descricao}</p>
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