"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Faixa from "@/components/Faixa/Faixa";
import { Cadeado, Templo } from "@/components/Icones/Icones";
import { LINKS } from "@/lib/links";
import styles from "./Header.module.css";

export default function Header() {
  const [aberto, setAberto] = useState(false);
  const caminho = usePathname();
  const ativo = (href) =>
    href === "/" ? caminho === "/" : caminho.startsWith(href);

  return (
    <header className={styles.header}>
      <div className={styles.topo} aria-hidden="true" />
      <div className={`container ${styles.barra}`}>
        <Link href="/" className={styles.logo} onClick={() => setAberto(false)}>
          <Templo className={styles.templo} />
          <span>
            <strong>História</strong>
            <small>Portal da disciplina · SENAI Valinhos</small>
          </span>
        </Link>
        <button
          type="button"
          className={styles.menu}
          aria-expanded={aberto}
          aria-controls="menu-principal"
          onClick={() => setAberto(!aberto)}
        >
          {aberto ? "Fechar" : "Menu"}
        </button>
        <nav
          id="menu-principal"
          className={`${styles.nav} ${aberto ? styles.aberto : ""}`}
          aria-label="Principal"
        >
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={ativo(l.href) ? styles.ativo : ""}
              aria-current={ativo(l.href) ? "page" : undefined}
              onClick={() => setAberto(false)}
            >
              {l.rotulo}
            </Link>
          ))}
          <Link
            href="/admin"
            className={styles.painel}
            onClick={() => setAberto(false)}
          >
            <Cadeado /> Painel
          </Link>
        </nav>
      </div>
      <Faixa tipo="meandro" className={styles.greca} />
    </header>
  );
}
