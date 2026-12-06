"use client";

import { useState } from "react";
import CardNoticia from "@/components/CardNoticia/CardNoticia";
import { Estado } from "@/components/Estados/Estados";
import PageHero from "@/components/PageHero/PageHero";
import { useCarregar } from "@/hooks/useCarregar";
import { listarNoticias } from "@/services/noticiasService";
import styles from "./Noticias.module.css";

const ORDENS = {
  recentes: {
    rotulo: "Mais recentes",
    fn: (a, b) => new Date(b.data) - new Date(a.data),
  },
  antigas: {
    rotulo: "Menos recentes",
    fn: (a, b) => new Date(a.data) - new Date(b.data),
  },
  az: {
    rotulo: "Título (A–Z)",
    fn: (a, b) => a.titulo.localeCompare(b.titulo, "pt-BR"),
  },
  za: {
    rotulo: "Título (Z–A)",
    fn: (a, b) => b.titulo.localeCompare(a.titulo, "pt-BR"),
  },
};

export default function Noticias() {
  const estado = useCarregar(listarNoticias);
  const [categoria, setCategoria] = useState("Todas");
  const [busca, setBusca] = useState("");
  const [ordem, setOrdem] = useState("recentes");

  const categorias = estado.dados
    ? ["Todas", ...new Set(estado.dados.map((n) => n.categoria))]
    : [];
  const termo = busca.trim().toLowerCase().replace(/^#\s*/, "");

  return (
    <>
      <PageHero
        etiqueta="Notícias"
        titulo="Notícias de História"
        texto="Conteúdos sobre períodos e temas da História, em linguagem acessível."
        cor="salvia"
      >
        <input
          type="search"
          className={styles.busca}
          placeholder="Buscar por título ou ID"
          aria-label="Buscar notícia por título ou ID"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </PageHero>
      <section className={`container ${styles.secao}`}>
        <Estado estado={estado} vazio="Ainda não há notícias publicadas.">
          {(lista) => {
            //um id exato tem prioridade. caso contrário, busca no titulo e na linha fina.
            const porId = termo && lista.some((n) => String(n.id) === termo);
            const filtradas = lista
              .filter((n) => {
                if (porId) return String(n.id) === termo;
                return (
                  (categoria === "Todas" || n.categoria === categoria) &&
                  (!termo ||
                    `${n.titulo} ${n.linhaFina ?? ""}`
                      .toLowerCase()
                      .includes(termo))
                );
              })
              .sort(ORDENS[ordem].fn);
            return (
              <>
                <div className={styles.barra}>
                  {/* biome-ignore lint/a11y/useSemanticElements: <fieldset> alteraria o layout; role="group" é suficiente */}
                  <div
                    className={styles.filtros}
                    role="group"
                    aria-label="Filtrar por categoria"
                  >
                    {categorias.map((c) => (
                      <button
                        key={c}
                        type="button"
                        className={c === categoria ? styles.ativo : ""}
                        onClick={() => setCategoria(c)}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                  <label className={styles.ordem}>
                    Ordenar por
                    <select
                      value={ordem}
                      onChange={(e) => setOrdem(e.target.value)}
                    >
                      {Object.entries(ORDENS).map(([chave, o]) => (
                        <option key={chave} value={chave}>
                          {o.rotulo}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                {filtradas.length === 0 ? (
                  <p className={styles.nada}>
                    Nenhuma notícia encontrada para esse filtro.
                  </p>
                ) : (
                  <div className={styles.grade}>
                    {filtradas.map((n) => (
                      <CardNoticia key={n.id} noticia={n} />
                    ))}
                  </div>
                )}
              </>
            );
          }}
        </Estado>
      </section>
    </>
  );
}