import { verificarAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { erro, lerId, ok, semConteudo, tratar } from "@/lib/resposta";
import { validarNoticia } from "@/lib/validarNoticia";

export const GET = tratar(async(_req, {params}) => {
    const id = lerId((await params).id);
    if (!id) return erro("ID inválido.", 404);

    const noticia = await prisma.noticia.findUnique({ where: { id } });
    if (!noticia) return erro("Notícia não encontrada.", 404);
    return ok(noticia);
});

export const PUT = tratar(async(req, { params }) => {
    const acesso = await verificarAdmin();
    if (!acesso.autorizado) return erro(acesso.mensagem, acesso.status);

    const id = lerId((await params).id);
    if (!id) return erro ("ID inválido", 404);

    const corpo = await req.json().catch(() => null);
    const { dados, erro: msg } = validarNoticia(corpo);
    if (msg) return erro(msg, 400);

    const existe = await prisma.noticia.findUnique({
        where: { id },
        select: { id: true },
    });
    if (!existe) return erro("Notícia não encontrada.", 404);

    const noticia = await prisma.noticia.update({ where: { id }, data: dados })
    return ok(noticia, "Notícia atualizada com sucesso.");
});

export const DELETE = tratar(async(_req, { params }) => {
    const acesso = await verificarAdmin();
    if (!acesso.autorizado) return erro(acesso.mensagem, acesso.status);

    const id = lerId((await params).id);
    if(!id) return erro("ID inválido", 400);

    const existe = await prisma.noticia.findUnique({
        where: { id },
        select: { id: true },
    });
    if (!existe) return erro("Notícia não encontrada.", 404);

    await prisma.noticia.delete({ where: { id } });
    return semConteudo();
})