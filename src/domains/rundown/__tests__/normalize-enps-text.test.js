import { describe, expect, test } from 'vitest';
import { normalizeEnpsText } from '../normalize-enps-text';
describe('normalizeEnpsText', () => {
    test('collapses line breaks, tabs, and non-breaking spaces inside a paragraph', () => {
        expect(normalizeEnpsText('  Bun\u00a0găsit.\r\n\tIata   principalele  subiecte.  ')).toBe('Bun găsit. Iata principalele subiecte.');
    });
    test('preserves Romanian diacritics and punctuation', () => {
        expect(normalizeEnpsText('  Ştirile noastre le găsiţi pe TVR Moldova.  ')).toBe('Ştirile noastre le găsiţi pe TVR Moldova.');
    });
    test('treats blank and dot-only paragraphs as empty content', () => {
        expect(normalizeEnpsText('')).toBe('');
        expect(normalizeEnpsText('   \r\n\t  ')).toBe('');
        expect(normalizeEnpsText('.')).toBe('');
    });
});
