import { prisma } from "@/lib/prisma";
import { erro, ok, tratar } from "@/lib/resposta";

export const POST = tratar(async(req) => {
    const corpo = await req.json().catch(() => null);
    const respostas = corpo?.respostas;
    if (!Array.isArray(respostas)) return erro("Envie a lista 'respostas'.", 400);

    const valido = respostas.every(
        (r) => Number.isInteger(r?.questaoId) && (r.alternativaId === null || Number.isInteger(r.alternativaId)),
    );
    if (!valido) return erro("Formato de respostas inválido.", 400);

    const questoes = await prisma.questao.findMany({
        orderBy: { id: "asc" },
        include: { alternativas: { orderBy: { id: "asc" } } },
    });
    const escolhidas = new Map(
        respostas.map((r) => [r.questaoId, r.alternativaId]),
    );

    const resultados = questoes.map((q) => {
        const correta = q.alternativas.find((a) => a.correta);
        const escolhida = escolhidas.get(q.id) ?? null;
        return {
            questaoId: q.id,
            enunciado: q.enunciado,
            alternativaEscolhida: escolhida,
            alternativaCorreta: correta?.id ?? null,
            acertou: escolhida !== null && escolhida === correta?.id,
            explicacao: q.explicacao,
        };
    });

    const acertos = resultados.filter((r) => r.acertou).length;
    const total = questoes.length;
    return ok(
        {
            acertos,
            total,
            percentual: total ? Math.round((acertos / total) * 100) : 0,
            resultados,
        },
        "Simulado corrigido com sucesso.",
    );
});