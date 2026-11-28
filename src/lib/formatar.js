export function formatarData(valor) {
  return new Date(valor).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Converte uma data ISO para o formato do <input type="date">.
export function paraInputData(valor) {
  return new Date(valor).toISOString().slice(0, 10);
}
