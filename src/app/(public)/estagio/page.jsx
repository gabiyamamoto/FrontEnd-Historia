"use client";

import Aparecer from "@/components/Aparecer/Aparecer";
import { Estado } from "@/components/Estados/Estados";
import PageHero from "@/components/PageHero/PageHero";
import { useCarregar } from "@/hooks/useCarregar";
import { listarEstagio } from "@/services/conteudoService";
import styles from "./Estagio.module.css";

const CURSOS = {
  1: { curso: "Mecatrônica e Automação", icone: "🤖", cor: "var(--turquesa)", foto: "mecatronica.png" },
  2: { curso: "Desenvolvimento de Sistemas", icone: "💻", cor: "var(--bordo)", foto: "sistemas.png" },
  3: { curso: "Eletrotécnica", icone: "⚡", cor: "var(--ambar)", foto: "eletrotecnica.png" },
  4: { curso: "Mecânica e Usinagem", icone: "⚙️", cor: "var(--terracota)", foto: "mecanica.png" },
  5: { curso: "Logística", icone: "🚚", cor: "var(--salvia)", foto: "logistica.png" },
  6: { curso: "Segurança do Trabalho", icone: "🦺", cor: "var(--turquesa)", foto: "seguranca.png" },
};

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
                  const c = CURSOS[e.numero] ?? {
                    curso: "SENAI Valinhos",
                    icone: "🎓",
                    cor: "var(--turquesa)",
                  };
                  const [cargo, local] = e.titulo.split(" · ");
                  return (
                    <Aparecer key={e.id} atraso={i * 80}>
                      <article className={styles.card}>
                        <div
                          className={styles.banner}
                          style={{
                            "--cor": c.cor,
                            "--foto": c.foto
                              ? `url(/img/estagio/${c.foto})`
                              : "none",
                          }}
                        >
                          <span className={styles.icone} aria-hidden="true">
                            {c.icone}
                          </span>
                          <span className={styles.curso}>{c.curso}</span>
                        </div>
                        <div className={styles.corpo}>
                          <h3>{cargo}</h3>
                          {local && <p className={styles.local}> {local}</p>}
                          <p>{e.descricao}</p>
                        </div>
                      </article>
                    </Aparecer>
                  );
                })}
              </div>
              <p className={styles.aviso}>
                Para se candidatar, procure a coordenação do SENAI Valinhos com
                currículo e declaração de matrícula. Confirme as vagas vigentes
                com a unidade.
              </p>
            </>
          )}
        </Estado>
      </section>
    </>
  );
}