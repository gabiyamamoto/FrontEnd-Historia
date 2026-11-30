const R = [
    "",
    "I",
    "II",
    "III",
    "IV",
    "V",
    "VI",
    "VII",
    "VIII",
    "IX",
    "X",
    "XI",
    "XII",
];

export const romano = (n) => R[n] ?? String(n);
//prucora o numero romano correspondente no array, caso nao encontre, retorna o numero original convertido em texto