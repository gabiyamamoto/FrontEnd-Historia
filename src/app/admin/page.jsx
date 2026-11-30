"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import Botao from "@/components/Botao/Botao";
import { Estado } from "@/components/Estado/Estado";
import { useCarregar } from "@/hooks/useCarregar";
import { formatarData } from "@/lib/formatarData";
import { excluirNoticia, listarNoticiasAdmin } from "@/services/noticiasService";
import styles from "./Admin.module.css";

export default function AdminNoticias() {
    const [versao, setVersao] = useState(0);
    const estado = useCarregar(listarNoticiasAdmin, [versao]);

    async function excluir(n) {
        if (!window.confirm(`Deseja realmente excluir a notícia "${n.titulo}"?`)) return;
        try {
            await excluirNoticia(n.id);
            toast.success(`Notícia "${n.titulo}" excluída com sucesso!`);
            setVersao(versao + 1);
        } catch (erro) {
            toast.error(`Erro ao excluir notícia "${n.titulo}": ${erro.message}`);
        }
    }

     return (
    <>
      <div className={styles.topo}>
        <div>
          <h1>Notícias</h1>
          {estado.dados && (
            <p className={styles.total}>
              {estado.dados.length} notícia(s) cadastrada(s)
            </p>
          )}
        </div>
        <Botao href="/admin/nova">Nova notícia</Botao>
      </div>
      <Estado estado={estado} vazio="Nenhuma notícia cadastrada.">
        {(lista) => (
          <div className={styles.tabelaWrap}>
            <table className={styles.tabela}>
              <thead>
                <tr>
                  <th>Título</th>
                  <th>Categoria</th>
                  <th>Data</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {lista.map((n) => (
                  <tr key={n.id} data-cy="linha-noticia">
                    <td className={styles.titulo}>{n.titulo}</td>
                    <td>
                      <span className={styles.tag}>{n.categoria}</span>
                    </td>
                    <td>{formatarData(n.data)}</td>
                    <td className={styles.acoes}>
                      <Botao
                        href={`/admin/${n.id}/editar`}
                        variante="claro"
                        pequeno
                      >
                        Editar
                      </Botao>
                      <Botao
                        variante="perigo"
                        pequeno
                        onClick={() => excluir(n)}
                      >
                        Excluir
                      </Botao>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Estado>
    </>
  );
}
