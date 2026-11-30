export function formatarData(valor) {
    return new Date(valor).toLocaleDateString("pt-BR", {
        day: "2-digit", //mostra o dia com dois números
        month: "long", // mostra o mês por extenso
        year: "numeric",
        timeZone: "UTC", //usa o fuso horário UTC para evitar alterações no dia da data durante a formatação
    });
}

//converte um data ISO para o formato do <input type="data"
export function paraInputData(valor) {
    return new Date(valor).toISOString().slice(0, 10);
}