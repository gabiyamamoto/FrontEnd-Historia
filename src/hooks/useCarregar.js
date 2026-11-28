"use client";

import { useEffect, useState } from "react";

// Executa uma função de serviço e expõe { dados, carregando, erro, fallback }.
export function useCarregar(funcao, deps = []) {
  const [estado, setEstado] = useState({
    dados: null,
    carregando: true,
    erro: null,
    fallback: false,
  });

  useEffect(() => {
    let ativo = true;
    setEstado((s) => ({ ...s, carregando: true, erro: null }));
    funcao()
      .then(
        (r) =>
          ativo &&
          setEstado({
            dados: r.dados ?? r,
            carregando: false,
            erro: null,
            fallback: Boolean(r.fallback),
          }),
      )
      .catch(
        (e) =>
          ativo &&
          setEstado({
            dados: null,
            carregando: false,
            erro: e,
            fallback: false,
          }),
      );
    return () => {
      ativo = false;
    };
    // biome-ignore lint/correctness/useExhaustiveDependencies: as dependências são informadas por quem chama o hook
  }, deps);

  return estado;
}
