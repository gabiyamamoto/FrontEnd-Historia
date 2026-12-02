import { prisma } from "@/lib/resposta";
import { erro, lerId, ok, tratar } from "@/lib/resposta";

export const GET = tratar(async (_req, { params }) => {
    const id = lerId((await params).id);
    if (!id) return erro("ID inválido.", 400);

    const video = await prisma.video.findUnique({ where: { id } });
    if (!video) return erro("Vídeo não encontrado.", 404);
    return ok(video);
});