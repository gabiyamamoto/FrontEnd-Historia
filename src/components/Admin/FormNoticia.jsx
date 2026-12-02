"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import Botao from "@/components/Botao/Botao";
import { CATEGORIAS } from "@/lib/categorias";
import { paraInputData } from "@/lib/formatar";
import { atualizarNoticia, criarNoticia } from "@/services/noticiasService";
import styles from "./FormNoticia.module.css";

const VAZIO = {
  imagem: "",
  categoria: "",
  titulo: "",
  linhaFina: "",
  autor: "",
  data: "",
  corpoTexto: "",
};

export default function FormNoticia({ noticia }) {
  const router = useRouter();
  const [form, setForm] = useState(
    noticia ? { ...noticia, data: paraInputData(noticia.data) } : VAZIO,
  );
  const [enviando, setEnviando] = useState(false);

  const campo = (nome) => ({
    id: nome,
    name: nome,
    value: form[nome],
    onChange: (e) => setForm({ ...form, [nome]: e.target.value }),
    required: true,
  });

  async function enviar(e) {
    e.preventDefault();
    setEnviando(true);
    try {
      const corpo = { ...form };
      delete corpo.id;
      if (noticia) await atualizarNoticia(noticia.id, corpo);
      else await criarNoticia(corpo);
      toast.success(
        noticia
          ? "Notícia atualizada com sucesso."
          : "Notícia cadastrada com sucesso.",
      );
      router.push("/admin");
    } catch (err) {
      toast.error(err.message);
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={enviar} className={styles.form}>
      <label htmlFor="titulo">Título</label>
      <input type="text" {...campo("titulo")} />

      <label htmlFor="linhaFina">Linha fina</label>
      <input type="text" {...campo("linhaFina")} />

      <div className={styles.duas}>
        <div>
          <label htmlFor="categoria">Categoria</label>
          <select {...campo("categoria")}>
            <option value="">Selecione</option>
            {CATEGORIAS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="data">Data</label>
          <input type="date" {...campo("data")} />
        </div>
      </div>

      <label htmlFor="autor">Autor</label>
      <input type="text" {...campo("autor")} />

      <label htmlFor="imagem">URL da imagem</label>
      <input type="url" {...campo("imagem")} placeholder="https://..." />
      {form.imagem && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={form.imagem}
          alt="Pré-visualização da imagem"
          className={styles.previa}
        />
      )}

      <label htmlFor="corpoTexto">Texto</label>
      <textarea rows={10} {...campo("corpoTexto")} />

      <div className={styles.botoes}>
        <Botao type="submit" disabled={enviando}>
          {enviando ? "Salvando..." : "Salvar notícia"}
        </Botao>
        <Botao
          type="button"
          variante="claro"
          onClick={() => router.push("/admin")}
        >
          Cancelar
        </Botao>
      </div>
    </form>
  );
}
