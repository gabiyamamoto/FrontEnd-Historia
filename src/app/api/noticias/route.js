import { verificarAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { erro, ok, tratar } from "@/lib/resposta";
import { validarNoticia } from "@/lib/validarNoticia";

export const GET = tratar(async () => {
    const noticias = await prisma.noticia.findMany({
        orderBy: [{ data: "desc" }, { id: "desc" }],
    });
    return ok(noticias);
});

export const POST = tratar(async (req) => {
    const acesso = await verificarAdmin();
    if (!acesso.autorizado) return erro(acesso.mensagem, acesso.status);

    const corpo = await req.json().catch(() => null);
    const { dados, erro: msg } = validarNoticia(corpo);
    if (msg) return erro(msg, 400);

    const noticia = await prisma.noticia.create({ data: dados });
    return ok(noticia, "Notícia cadastrada com sucesso.", 201);
});