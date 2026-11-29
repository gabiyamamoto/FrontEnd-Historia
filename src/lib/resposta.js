import { NextResponse } from "next/server";

export function ok(
    dados,
    mensagem = "Consulta realizada com sucesso.",
    status = 200,
) {
    return NextResponse.json({ sucesso: true, mensagem, dados }, { status });
}

export function erro(mensagem, status = 500) {
  return NextResponse.json(
    { sucesso: false, mensagem, dados: null },
    { status },
  );
}

export function semConteudo() {
    return new NextResponse(null, { status: 204 });
}

//executa o handler e converte exceções inesperadas em 500.
export function tratar(handler) {
    return async (...args) => {
        try {
            return await handler(...args);
        } catch (e) {
            console.error(e);
            return erro("Erro interno do servidor.", 500);
        }
    };
}

//lê o id da rota e retorna null se não for um inteiro positivo
export function lerId(valor) {
    const n = Number(valor);
    return Number.isInteger(n) && n > 0 ? n : null;
}