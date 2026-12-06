"use client";

import Aparecer from "@/components/Aparecer/Aparecer";
import { Estado } from "@/components/Estados/Estados";
import PageHero from "@/components/PageHero/PageHero";
import { useCarregar } from "@/hooks/useCarregar";
import { listarEstagio } from "@/services/conteudoService";
import styles from "./Estagio.module.css";

export default function Estagio() {
  const estado = useCarregar(listarEstagio);
  return (
    <>
      <PageHero
        etiqueta="Estágio"
        titulo="Estágio"
        texto="Informações educativas sobre estágios e oportunidades profissionais relacionadas aos cursos do SENAI Valinhos."
        cor="turquesa"
      />
      <section className={`container ${styles.secao}`}>
        <Estado estado={estado}>
          {(lista) => (
            <>
              <div className={styles.grade}>
                {lista.map((e, i) => {
                  const [curso, cargo] = e.titulo.split(" · ");
                  return (
                    <Aparecer key={e.id} atraso={i * 80}>
                      <article className={styles.card}>
                        <div className={styles.topo}>
                          <span className={styles.curso}>{curso}</span>
                        </div>
                        <div className={styles.corpo}>
                          <p className={styles.rotulo}>Oportunidade de estágio</p>
                          <h3>{cargo ?? curso}</h3>
                          <p>{e.descricao}</p>
                        </div>
                      </article>
                    </Aparecer>
                  );
                })}
              </div>
              <p className={styles.aviso}>
                Confirme as regras e as oportunidades do seu curso diretamente
                com a coordenação do SENAI Valinhos.
              </p>
            </>
          )}
        </Estado>
      </section>
    </>
  );
}