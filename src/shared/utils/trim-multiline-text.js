export function trimMultilineText(value) {
    return value
        .trim()
        .split('\n')
        .map((line) => line.trim())
        .join('\n');
}
