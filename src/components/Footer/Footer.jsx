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
            <i style={{ background: "#d8b98c" }} />
            <i style={{ background: "#b9cdd6" }} />
            <i style={{ background: "#8fc3d1" }} />
            <i style={{ background: "#4a7488" }} />
            <i style={{ background: "#e3ecf0" }} />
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