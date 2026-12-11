export function normalizeText(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase().trim()
}

export function capitalizeWords(text: string): string {
    return text
        .toLowerCase()
        .replace(/\b\w/g, (char) => char.toUpperCase())
}