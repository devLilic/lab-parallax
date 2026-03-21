import { describe, expect, test } from 'vitest';
import { extractBaseSlug } from '../extract-base-slug';
describe('extractBaseSlug', () => {
    test.each([
        ['STORY-INTRO', 'STORY'],
        ['STORY-BETA', 'STORY'],
        ['STORY OFF-INTRO', 'STORY OFF'],
        ['STORY OFF-OFF', 'STORY OFF'],
        ['STORY-LIVE', 'STORY'],
        ['STORY-SNC', 'STORY'],
    ])('derives "%s" -> "%s"', (heading, expected) => {
        expect(extractBaseSlug(heading)).toBe(expected);
    });
    test('keeps utility labels stable instead of forcing them into story slugs', () => {
        expect(extractBaseSlug('GENERIC OUT')).toBe('GENERIC OUT');
        expect(extractBaseSlug('PA-INTRO')).toBe('PA');
    });
    test('is deterministic for repeated calls', () => {
        const heading = 'MD INSCRIERI LA SCOALA OFF-OFF';
        expect(extractBaseSlug(heading)).toBe(extractBaseSlug(heading));
    });
});
