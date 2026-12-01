import Faixa from "@/components/Faixa/Faixa";
import styles from "./PageHero.module.css";

// cor: salvia | ambar | turquesa | bordo | terracota
export default function PageHero({
  etiqueta,
  titulo,
  texto,
  cor = "salvia",
  children,
}) {
  return (
    <section className={`${styles.hero} ${styles[cor]} grao`}>
      <div className={`container ${styles.conteudo}`}>
        <div>
          {etiqueta && <p className={styles.etiqueta}>{etiqueta}</p>}
          <h1>{titulo}</h1>
          {texto && <p className={styles.texto}>{texto}</p>}
        </div>
        {children && <div className={styles.extra}>{children}</div>}
      </div>
      <Faixa tipo="meandro" className={styles.faixa} />
    </section>
  );
}
