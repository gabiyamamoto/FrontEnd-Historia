import { Estado } from "@/components/Estados/Estados";
import { useCarregar } from "@/hooks/useCarregar";
import { buscarNoticiaAdmin } from "@/services/noticiasService";

"use client";

import { use } from "react";
import FormNoticia from "@/components/Admin/FormNoticia";

export default function EditarNoticia({ params }) {
    const { id } = use(params);
    const estado = useCarregar(() => buscarNoticiaAdmin(id), [id]);

    return (
        <>
            <h1 style={{ marginBottom: "1.5rem", textTransform: "uppercase" }}>
                Editar notícia
            </h1>
            <Estado estado={estado}>
                {(noticia) => <FormNoticia noticia={noticia} />}
            </Estado>
        </>
    );
}