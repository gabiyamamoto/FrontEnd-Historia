import { prisma } from "@/lib/prisma";
import { ok, tratar } from "@/lib/resposta";

export const GET = tratar(async() => {
    const dados = await prisma.dica.findMany({
        where: { tipo: "APRENDIZAGEM" },
        orderBy: { numero: "asc" },
    });
    return ok(dados);
});