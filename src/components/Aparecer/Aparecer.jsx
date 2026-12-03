"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Aparecer.module.css";

// Revela o conteúdo com fade + deslize quando entra na tela.
export default function Aparecer({
  children,
  atraso = 0,
  lado = "baixo",
  as: Tag = "div",
  className = "",
  style,
  ...resto
}) {
  const ref = useRef(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisivel(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisivel(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`${styles.aparecer} ${styles[lado]} ${visivel ? styles.visivel : ""} ${className}`}
      style={{ ...style, transitionDelay: `${atraso}ms` }}
      {...resto}
    >
      {children}
    </Tag>
  );
}
