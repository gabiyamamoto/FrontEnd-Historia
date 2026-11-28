"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import Botao from "@/components/Botao/Botao";
import { Estado } from "@/components/Estados/Estados";
import PageHero from "@/components/PageHero/PageHero";
import { useCarregar } from "@/hooks/useCarregar";
import { corrigirSimulado, listarQuestoes } from "@/services/simuladoService";
import styles from "./Simulado.module.css";

const LETRAS = ["A", "B", "C", "D", "E"];

export default function Simulado() {
  const [tentativa, setTentativa] = useState(0);
  const estado = useCarregar(
    async () => ({ dados: await listarQuestoes() }),
    [tentativa],
  );

  return (
    <>
      <PageHero
        etiqueta="Simulado"
        titulo="Simulado de História"
        texto="Responda às questões e confira o resultado ao final."
        cor="ambar"
      />
      <section className={`container ${styles.secao}`}>
        <Estado estado={estado} vazio="Ainda não há questões disponíveis.">
          {(questoes) => (
            <Prova
              key={tentativa}
              questoes={questoes}
              reiniciar={() => setTentativa((t) => t + 1)}
            />
          )}
        </Estado>
      </section>
    </>
  );
}

function Prova({ questoes, reiniciar }) {
  const [atual, setAtual] = useState(0);
  const [respostas, setRespostas] = useState({}); // { [questaoId]: alternativaId }
  const [resultado, setResultado] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const questao = questoes[atual];
  const respondidas = Object.keys(respostas).length;

  async function finalizar() {
    if (respondidas < questoes.length) {
      const ok = window.confirm(
        `Você respondeu ${respondidas} de ${questoes.length} questões. Deseja finalizar mesmo assim?`,
      );
      if (!ok) return;
    }
    setEnviando(true);
    try {
      const lista = questoes.map((q) => ({
        questaoId: q.id,
        alternativaId: respostas[q.id] ?? null,
      }));
      setResultado(await corrigirSimulado(lista));
      toast.success("Simulado corrigido!");
    } catch (e) {
      toast.error(e.message);
    } finally {
      setEnviando(false);
    }
  }

  if (resultado)
    return (
      <Resultado
        resultado={resultado}
        questoes={questoes}
        reiniciar={reiniciar}
      />
    );

  return (
    <div className={styles.prova}>
      <div className={styles.questaoCol}>
        <p className={styles.progresso} role="status">
          Questão {atual + 1} de {questoes.length}
        </p>
        <fieldset className={styles.questao}>
          <legend>{questao.enunciado}</legend>
          {questao.alternativas.map((a, i) => (
            <label
              key={a.id}
              className={respostas[questao.id] === a.id ? styles.marcada : ""}
            >
              <input
                type="radio"
                name={`questao-${questao.id}`}
                checked={respostas[questao.id] === a.id}
                onChange={() =>
                  setRespostas({ ...respostas, [questao.id]: a.id })
                }
              />
              <strong>{LETRAS[i]})</strong> {a.texto}
            </label>
          ))}
        </fieldset>
        <div className={styles.acoes}>
          <Botao
            variante="claro"
            disabled={atual === 0}
            onClick={() => setAtual(atual - 1)}
          >
            Anterior
          </Botao>
          {atual < questoes.length - 1 ? (
            <Botao onClick={() => setAtual(atual + 1)}>Próxima</Botao>
          ) : (
            <Botao disabled={enviando} onClick={finalizar}>
              {enviando ? "Corrigindo..." : "Finalizar simulado"}
            </Botao>
          )}
        </div>
      </div>

      <aside className={styles.painel}>
        <h2>Seu desempenho</h2>
        <p>
          {respondidas} de {questoes.length} respondidas
        </p>
        <div className={styles.barra} aria-hidden="true">
          <i style={{ width: `${(respondidas / questoes.length) * 100}%` }} />
        </div>
        {/* biome-ignore lint/a11y/useSemanticElements: <fieldset> alteraria o layout; role="group" é suficiente */}
        <div
          className={styles.mapa}
          role="group"
          aria-label="Navegação entre questões"
        >
          {questoes.map((q, i) => (
            <button
              key={q.id}
              type="button"
              aria-label={`Ir para a questão ${i + 1}`}
              aria-current={i === atual}
              className={`${i === atual ? styles.atual : ""} ${respostas[q.id] ? styles.feita : ""}`}
              onClick={() => setAtual(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}

function Resultado({ resultado, questoes, reiniciar }) {
  const textoDe = (questao, altId) =>
    questao.alternativas.find((a) => a.id === altId)?.texto ?? "Sem resposta";

  return (
    <div className={styles.resultado}>
      <div className={styles.nota}>
        <h2>
          Você acertou {resultado.acertos} de {resultado.total} (
          {resultado.percentual}%)
        </h2>
        <Botao variante="escuro" onClick={reiniciar}>
          Refazer simulado
        </Botao>
      </div>

      {resultado.resultados.map((r, i) => {
        const questao = questoes.find((q) => q.id === r.questaoId);
        return (
          <article
            key={r.questaoId}
            className={`${styles.item} ${r.acertou ? styles.certa : styles.errada}`}
          >
            <h3>
              {i + 1}. {r.enunciado}
            </h3>
            <p>
              <strong>Sua resposta:</strong>{" "}
              {textoDe(questao, r.alternativaEscolhida)} {r.acertou ? "✔" : "✘"}
            </p>
            {!r.acertou && (
              <p>
                <strong>Resposta correta:</strong>{" "}
                {textoDe(questao, r.alternativaCorreta)}
              </p>
            )}
            <p className={styles.explicacao}>{r.explicacao}</p>
          </article>
        );
      })}
    </div>
  );
}
