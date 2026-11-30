import Link from "next/link";
import Faixa from "@/components/Faixa/Faixa";
import { Cadeado } from "@/components/Icones/Icones";
import { LINKS } from "@/lib/links";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Faixa tipo="meandro" className={styles.greca} />
      <div className={`container ${styles.grade}`}>
        <div>
          <p className={styles.marca}>História</p>
          <p>
            Portal educacional da disciplina de História, projeto integrador do
            SENAI Valinhos.
          </p>
          <div className={styles.paleta} aria-hidden="true">
            <i style={{ background: "#e8a83c" }} />
            <i style={{ background: "#b8ccb9" }} />
            <i style={{ background: "#7ec4cb" }} />
            <i style={{ background: "#a25b42" }} />
            <i style={{ background: "#fff3d6" }} />
          </div>
        </div>
        <nav aria-label="Rodapé">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.rotulo}
            </Link>
          ))}
        </nav>
        <div>
          <Link href="/admin" className={styles.painel}>
            <Cadeado /> Painel administrativo
          </Link>
          <p className={styles.nota}>
            Conteúdos de exemplo para fins educacionais.
          </p>
        </div>
      </div>
    </footer>
  );
}
