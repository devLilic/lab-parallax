import { normalizeWhitespace } from '@shared/utils/normalize-whitespace'

export function normalizeEnpsText(value: string): string {
  const normalized = normalizeWhitespace(value)

  if (/^[.,]+$/.test(normalized)) {
    return ''
  }

  return normalized
}
