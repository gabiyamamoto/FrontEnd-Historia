"use client";

import Aparecer from "@/components/Aparecer/Aparecer";
import { Estado } from "@/components/Estados/Estados";
import PageHero from "@/components/PageHero/PageHero";
import { useCarregar } from "@/hooks/useCarregar";
import { listarEstagio } from "@/services/conteudoService";
import styles from "./Estagio.module.css";

const CATEGORIAS = {
  "Cursos Técnicos": {
    icone: "🎓",
    cor: "var(--turquesa)",
    sub: "2 anos, gratuitos. Os mais disputados da unidade, costumam abrir turmas semestralmente.",
  },
  "Aprendizagem Industrial": {
    icone: "🛠️",
    cor: "var(--terracota)",
    sub: "Jovem Aprendiz: cursos gratuitos para quem está entrando no mercado de trabalho.",
  },
  "Cursos Livres": {
    icone: "⚡",
    cor: "var(--ambar)",
    sub: "Curta duração. Oficinas com turmas frequentes para qualificação rápida.",
  },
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
          {(lista) => {
            const grupos = [];
            for (const e of lista) {
              const [categoria, nome] = e.titulo.split(" · ");
              let g = grupos.find((x) => x.categoria === categoria);
              if (!g) {
                g = { categoria, itens: [] };
                grupos.push(g);
              }
              g.itens.push({ ...e, nome: nome ?? e.titulo });
            }
            return (
              <>
                {grupos.map((g) => {
                  const c = CATEGORIAS[g.categoria] ?? {
                    icone: "🎓",
                    cor: "var(--turquesa)",
                    sub: "",
                  };
                  return (
                    <div key={g.categoria} className={styles.grupo}>
                      <Aparecer>
                        <header
                          className={styles.cabeca}
                          style={{ "--cor": c.cor }}
                        >
                          <span className={styles.icone} aria-hidden="true">
                            {c.icone}
                          </span>
                          <div>
                            <h2>{g.categoria}</h2>
                            {c.sub && <p>{c.sub}</p>}
                          </div>
                        </header>
                      </Aparecer>
                      <div className={styles.grade}>
                        {g.itens.map((e, i) => (
                          <Aparecer key={e.id} atraso={i * 80}>
                            <article
                              className={styles.card}
                              style={{ "--cor": c.cor }}
                            >
                              <h3>{e.nome}</h3>
                              <p>{e.descricao}</p>
                            </article>
                          </Aparecer>
                        ))}
                      </div>
                    </div>
                  );
                })}
                <p className={styles.aviso}>
                  Confirme turmas, datas e inscrições diretamente com o SENAI
                  Valinhos.
                </p>
              </>
            );
          }}
        </Estado>
      </section>
    </>
  );
}