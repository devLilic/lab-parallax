export function normalizeWhitespace(value) {
    return value.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
}
