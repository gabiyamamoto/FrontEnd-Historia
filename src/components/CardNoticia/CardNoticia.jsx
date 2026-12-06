import Link from "next/link";
import { formatarData } from "@/lib/formatar";
import styles from "./CardNoticia.module.css";

export default function CardNoticia({ noticia }) {
  return (
    <article className={styles.card}>
      {/* URL externa: usamos <img> simples */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={styles.imagem}
        src={noticia.imagem}
        alt=""
        loading="lazy"
      />
      <div className={styles.corpo}>
        <span className={styles.categoria}>{noticia.categoria} · #{noticia.id}</span>
        <h3 className={styles.titulo}>
          <Link href={`/noticias/${noticia.id}`}>{noticia.titulo}</Link>
        </h3>
        <p className={styles.linhaFina}>{noticia.linhaFina}</p>
        <p className={styles.meta}>
          {formatarData(noticia.data)} · {noticia.autor}
        </p>
      </div>
    </article>
  );
}
