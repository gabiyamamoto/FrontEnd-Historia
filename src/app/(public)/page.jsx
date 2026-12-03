"use client";

import Link from "next/link";
import Aparecer from "@/components/Aparecer/Aparecer";
import Botao from "@/components/Botao/Botao";
import CardNoticia from "@/components/CardNoticia/CardNoticia";
import Carrossel from "@/components/Carrossel/Carrossel";
import { Estado } from "@/components/Estados/Estados";
import Faixa from "@/components/Faixa/Faixa";
import { Seta } from "@/components/Icones/Icones";
import { useCarregar } from "@/hooks/useCarregar";
import { listarNoticias } from "@/services/noticiasService";
import styles from "./Home.module.css";

const CIVILIZACOES = [
  {
    cls: "egito",
    titulo: "Egito",
    texto:
      "Rio Nilo, escrita hieroglífica e uma sociedade organizada em torno do faraó.",
  },
  {
    cls: "grecia",
    titulo: "Grécia",
    texto: "Cidades-Estado, filosofia, teatro e as origens da democracia.",
  },
  {
    cls: "roma",
    titulo: "Roma",
    texto:
      "Da república ao império: leis, engenharia e a expansão pelo Mediterrâneo.",
  },
];

const PERIODOS = [
  { nome: "Pré-História", cor: "#8fb0be" },
  { nome: "Antiguidade", cor: "#d8b98c" },
  { nome: "Idade Média", cor: "#b9cdd6" },
  { nome: "Idade Moderna", cor: "#8fc3d1" },
  { nome: "Contemporânea", cor: "#e3ecf0" },
];

const ATALHOS = [
  {
    href: "/simulado",
    titulo: "Simulado",
    texto: "Teste seus conhecimentos com questões comentadas.",
  },
  {
    href: "/carreiras",
    titulo: "Carreiras",
    texto: "Profissões em que a História faz diferença.",
  },
  {
    href: "/dicas",
    titulo: "Dicas",
    texto: "Como estudar, aprender e se preparar para vestibulares.",
  },
];

export default function Home() {
  const noticias = useCarregar(listarNoticias);

  return (
    <>
      <section className={`${styles.hero} grao`}>
        <div className={`container ${styles.heroGrade}`}>
          <div>
            <p className={styles.etiqueta}>Portal da disciplina de História</p>
            <h1>
              Entenda o passado.
              <br />
              <span>Leia o presente.</span>
            </h1>
            <p className={styles.lead}>
              Notícias, dicas de estudo, vídeos e um simulado pensados para
              estudantes do Ensino Médio e dos cursos técnicos do SENAI
              Valinhos.
            </p>
            <div className={styles.acoes}>
              <Botao href="/noticias" variante="claro">
                Ver notícias
              </Botao>
              <Botao href="/simulado" variante="contorno">
                Fazer o simulado
              </Botao>
            </div>
          </div>
          <div className={styles.palco}>
            <Carrossel className={styles.quadro} />
            <Carrossel
              inicio={2}
              intervalo={4200}
              legenda={false}
              className={styles.mini}
            />
            <img src="/img/torre.webp" alt="" className={styles.torre} />
          </div>
        </div>
        <Faixa tipo="meandro" className={styles.greca} />
      </section>

      <section className={`container ${styles.secao}`}>
        <h2 className={styles.titulo}>Egito, Grécia e Roma</h2>
        <div className={styles.tres}>
          {CIVILIZACOES.map((c, i) => (
            <Aparecer
              key={c.cls}
              as="article"
              atraso={i * 120}
              className={`${styles.civ} ${styles[c.cls]}`}
            >
              <Faixa
                tipo={c.cls === "grecia" ? "meandro" : "ondas"}
                className={styles.civFaixa}
              />
              <h3>{c.titulo}</h3>
              <p>{c.texto}</p>
            </Aparecer>
          ))}
        </div>
      </section>

      <section className={styles.periodos}>
        <div className="container">
          <h2 className={styles.tituloClaro}>O que você estuda em História</h2>
          <div className={styles.linha}>
            {PERIODOS.map((p, i) => (
              <Aparecer
                key={p.nome}
                as="span"
                atraso={i * 90}
                style={{ background: p.cor }}
              >
                {p.nome}
              </Aparecer>
            ))}
          </div>
        </div>
      </section>

      <section className={`container ${styles.secao}`}>
        <div className={styles.cabecalho}>
          <h2 className={styles.titulo}>Notícias recentes</h2>
          <Link href="/noticias" className={styles.todas}>
            Todas as notícias <Seta />
          </Link>
        </div>
        <Estado estado={noticias} vazio="Ainda não há notícias publicadas.">
          {(lista) => (
            <div className={styles.tres}>
              {lista.slice(0, 3).map((n) => (
                <CardNoticia key={n.id} noticia={n} />
              ))}
            </div>
          )}
        </Estado>
      </section>

      <section className={`container ${styles.secao}`}>
        <h2 className={styles.titulo}>Destaques</h2>
        <div className={styles.tres}>
          {ATALHOS.map((a, i) => (
            <Aparecer key={a.href} atraso={i * 120}>
              <Link href={a.href} className={styles.atalho}>
                <h3>{a.titulo}</h3>
                <p>{a.texto}</p>
                <Seta />
              </Link>
            </Aparecer>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <div className={`container ${styles.ctaConteudo}`}>
          <h2>Vestibular chegando?</h2>
          <p>
            Veja estratégias de estudo e confira os temas que mais aparecem nas
            provas.
          </p>
          <Botao href="/dicas" variante="claro">
            Ver dicas
          </Botao>
        </div>
      </section>
    </>
  );
}