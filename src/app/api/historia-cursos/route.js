import { prisma } from "@/lib/prisma";
import { ok, tratar } from "@/lib/resposta";

export const GET = tratar(async () => {
  const dados = await prisma.cursoTecnico.findMany({
    orderBy: { numero: "asc" },
  });
  return ok(dados);
});
