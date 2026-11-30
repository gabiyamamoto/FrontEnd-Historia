"use client";

import { Estado } from "@/components/Estados/Estados";
import PageHero from "@/components/PageHero/PageHero";
import { useCarregar } from "@/hooks/useCarregar";
import { romano } from "@/lib/romano";
import { listarIntegrantes } from "@/services/conteudoService";
import styles from "./Sobre.module.css";

const VALORES = [
  {
    titulo: "Missão",
    texto:
      "Aproximar estudantes do conhecimento histórico com conteúdo claro, confiável e acessível.",
  },
  {
    titulo: "Visão",
    texto:
      "Ser uma referência de estudo de História para o Ensino Médio e os cursos técnicos.",
  },
  {
    titulo: "Valores",
    texto:
      "Rigor, curiosidade, respeito à diversidade e uso responsável das fontes.",
  },
];

export default function Sobre() {
  const estado = useCarregar(listarIntegrantes);
  return (
    <>
      <PageHero
        etiqueta="Sobre nós"
        titulo="Sobre o projeto"
        texto="Um portal de História criado como Projeto Integrador do SENAI Valinhos."
        cor="salvia"
      />
      <section className={`container ${styles.secao}`}>
        <div className={styles.tres}>
          {VALORES.map((v) => (
            <article key={v.titulo} className={styles.valor}>
              <h3>{v.titulo}</h3>
              <p>{v.texto}</p>
            </article>
          ))}
        </div>

        <h2 className={styles.titulo}>Equipe</h2>
        <Estado estado={estado} vazio="Integrantes ainda não cadastrados.">
          {(lista) => (
            <div className={styles.equipe}>
              {lista.map((i, n) => (
                <article key={i.id} className={styles.integrante}>
                  {i.urlFoto ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={i.urlFoto}
                      alt={`Foto de ${i.nome}`}
                      className={styles.foto}
                    />
                  ) : (
                    <span className={styles.medalhao}>{romano(n + 1)}</span>
                  )}
                  <h3>{i.nome}</h3>
                  <p className={styles.cargo}>{i.cargo}</p>
                  <p>{i.descricaoCargo}</p>
                </article>
              ))}
            </div>
          )}
        </Estado>
      </section>
    </>
  );
}
