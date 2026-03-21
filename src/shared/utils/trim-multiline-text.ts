export function trimMultilineText(value: string): string {
  return value
    .trim()
    .split('\n')
    .map((line) => line.trim())
    .join('\n')
}
