"use client";

import { useState, useEffect } from "react";

export function useCarregar(funcao, deps = []) {
    const [estado, setEstado] = useState({
        dados: null,
        carregando: true,
        erro: null,
        fallback: false
    });

    useEffect(() => {
        let ativo = true;

        setEstado((s) => ({ ...s, carregando: true, erro: null }));
        funcao()
            .then(
                (r) =>
                    ativo && setEstado({ dados: r.dados ?? r, carregando: false, erro: null, fallback: Boolean(r.fallback), })
            )
            .catch(
                (e) =>
                    ativo && setEstado({ dados: null, carregando: false, erro: e, fallback: false }),
            );

        return () => {
            ativo = false;
        };
    }, deps);
    return estado;
}
