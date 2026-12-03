"use client";

import { useEffect, useState } from "react";
import { PINTURAS } from "@/lib/pinturas";
import styles from "./Carrossel.module.css";

// Passa as pinturas em fade com zoom lento. `inicio` desloca o primeiro quadro.
export default function Carrossel({
  inicio = 0,
  intervalo = 5000,
  legenda = true,
  className = "",
}) {
  const [atual, setAtual] = useState(inicio % PINTURAS.length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(
      () => setAtual((a) => (a + 1) % PINTURAS.length),
      intervalo,
    );
    return () => clearInterval(id);
  }, [intervalo]);

  return (
    <figure className={`${styles.carrossel} ${className}`}>
      {PINTURAS.map((p, i) => (
        // biome-ignore lint/performance/noImgElement: imagens estáticas locais
        <img
          key={p.src}
          src={p.src}
          alt={i === atual ? `${p.titulo}, ${p.autor}` : ""}
          aria-hidden={i !== atual}
          className={i === atual ? styles.ativa : ""}
        />
      ))}
      {legenda && (
        <figcaption key={atual}>
          <strong>{PINTURAS[atual].titulo}</strong>
          <span>{PINTURAS[atual].autor}</span>
        </figcaption>
      )}
      <div className={styles.pontos} aria-hidden="true">
        {PINTURAS.map((p, i) => (
          <i key={p.src} className={i === atual ? styles.ponto : ""} />
        ))}
      </div>
    </figure>
  );
}
