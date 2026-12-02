import { prisma } from "@/lib/resposta";
import { ok, tratar } from "@/lib/resposta";

export const GET = tratar(async () => {
    const dados = await prisma.video.findMany({ orderBy: { id: "asc" } });
    return ok(dados);
})