/** 13.5 -> "13,50" */
export const euro = (bedrag: number) => bedrag.toLocaleString('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
