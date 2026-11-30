import { prisma } from "@/lib/prisma";
import { ok, tratar } from "@/lib/resposta";

//o campo 'correta' e a explicação nunca são enviados aqui: só após a correção
export const GET = tratar(async() => {
    const questoes = await prisma.questao.findMany({
        orderBy: { id: "asc" },
        select: {
            id: true,
            enunciado: true,
            alternativas: {
                orderBy: { id: "asc" },
                select: { id: true, texto: true },
            },
        },
    });
    return ok(questoes);
});