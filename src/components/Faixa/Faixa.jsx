import styles from "./Faixa.module.css";

// Faixa decorativa: tipo "meandro" (greca) ou "ondas". A cor vem de `color` no elemento pai ou da prop `cor`.
export default function Faixa({ tipo = "meandro", cor, className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`${styles.faixa} ${styles[tipo]} ${className}`}
      style={cor ? { color: cor } : undefined}
    />
  );
}
