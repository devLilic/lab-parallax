import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, test } from 'vitest';
import { parseEnpsHtml } from '../parse-enps-html';
function readFixture(name) {
    return readFileSync(path.resolve(__dirname, '../../../../test/fixtures/htm', name), 'utf8');
}
describe('parseEnpsHtml', () => {
    test('extracts the rundown title and ordered sections from anchor blocks', () => {
        const html = readFixture('telejurnal-1300-trimmed.htm');
        const rundown = parseEnpsHtml(html);
        expect(rundown.title).toBe('TELEJURNAL  1300');
        expect(rundown.sections.map((section) => section.heading)).toEqual([
            'GENERIC  IN',
            'HEADLINES-INTRO',
            'HEADLINES-BETA',
            'MD SITUATIE NISTRU LUNI-INTRO',
            'MD SITUATIE NISTRU LUNI-LIVE',
            'MD SITUATIE NISTRU LUNI-BETA',
            'MD INSCRIERI LA SCOALA OFF-INTRO',
            'MD INSCRIERI LA SCOALA OFF-OFF',
            'TEASE LUCRARI CAMP',
            'PA-INTRO',
            'GENERIC OUT',
        ]);
    });
    test('keeps the raw anchor heading, including ENPS spacing, while deriving kind and base slug', () => {
        const html = readFixture('telejurnal-1300-trimmed.htm');
        const rundown = parseEnpsHtml(html);
        const genericIn = rundown.sections[0];
        const liveSection = rundown.sections[4];
        const offSection = rundown.sections[7];
        expect(genericIn.heading).toBe('GENERIC  IN');
        expect(genericIn.kind).toEqual({
            family: 'utility',
            variant: 'GENERIC',
            isStory: false,
            isUtility: true,
        });
        expect(liveSection.baseSlug).toBe('MD SITUATIE NISTRU LUNI');
        expect(liveSection.kind).toEqual({
            family: 'story',
            variant: 'LIVE',
            isStory: true,
            isUtility: false,
        });
        expect(offSection.baseSlug).toBe('MD INSCRIERI LA SCOALA OFF');
        expect(offSection.kind).toEqual({
            family: 'story',
            variant: 'OFF',
            isStory: true,
            isUtility: false,
        });
    });
    test('preserves text paragraphs for story sections', () => {
        const html = readFixture('telejurnal-1300-trimmed.htm');
        const rundown = parseEnpsHtml(html);
        const betaSection = rundown.sections.find((section) => section.heading === 'MD SITUATIE NISTRU LUNI-BETA');
        expect(betaSection).toBeDefined();
        expect(betaSection?.paragraphs.slice(0, 5)).toEqual([
            'MD SITUAŢIE NISTRU LUNI',
            'TITLU CONTINUĂ ACŢIUNILE DE DEPOLUARE PE NISTRU',
            'INTRO Situaţia pe Nistru rămâne alarmantă. Astăzi, la Coşniţa, Dubăsari, autorităţile urmează să instaleze un nou baraj absorbant, în calea petelor de hidrocaburi din apa râului. Acolo se află şi Virginia Pîntea care ne oferă detalii. Virginia, bună ziua, te ascultăm.',
            'Locaţie: COŞNIŢA, DUBĂSARI',
            'LIVE VIRGINIA PÎNTEA, jurnalist TVR MOLDOVA',
        ]);
        expect(betaSection?.text).toContain('Între timp, autorităţile municipale din Chişinău dau asigurări că apa de la robinete e bună de băut.');
        expect(betaSection?.text).toContain('REPORTER: LILIA ŢURCANU');
    });
    test('handles empty sections like dot-only or blank bodies gracefully', () => {
        const liveFixture = readFixture('telejurnal-1300-trimmed.htm');
        const emptyFixture = readFixture('synthetic-empty-sections.htm');
        const liveRundown = parseEnpsHtml(liveFixture);
        const emptyRundown = parseEnpsHtml(emptyFixture);
        expect(liveRundown.sections.find((section) => section.heading === 'MD SITUATIE NISTRU LUNI-LIVE')).toMatchObject({
            paragraphs: [],
            text: '',
        });
        expect(emptyRundown.sections.find((section) => section.heading === 'MD EMPTY STORY-INTRO')).toMatchObject({
            paragraphs: [],
            text: '',
        });
    });
    test('marks utility blocks like headlines, tease, meteo, pa, and generic as non-story sections', () => {
        const html = readFixture('telejurnal-1900-utility-trimmed.htm');
        const rundown = parseEnpsHtml(html);
        const summary = rundown.sections.map((section) => ({
            heading: section.heading,
            family: section.kind.family,
            variant: section.kind.variant,
        }));
        expect(summary).toEqual([
            { heading: 'HEADLINES-INTRO', family: 'utility', variant: 'HEADLINES' },
            { heading: 'TEASE GHERMAN ONU', family: 'utility', variant: 'TEASE' },
            { heading: 'MD ACCIDENT STRASENI-SNC', family: 'story', variant: 'SNC' },
            { heading: 'MD LAUREATI ORDIN EUROPEAN-SNC', family: 'story', variant: 'SNC' },
            { heading: 'MD LAUREATI ORDIN EUROPEAN-OFF', family: 'story', variant: 'OFF' },
            { heading: 'METEO-INTRO', family: 'utility', variant: 'METEO' },
            { heading: 'PA-INTRO', family: 'utility', variant: 'PA' },
            { heading: 'GENERIC OUT', family: 'utility', variant: 'GENERIC' },
        ]);
    });
    test('is deterministic and anchored to story blocks rather than the index table order', () => {
        const html = readFixture('synthetic-anchor-order.htm');
        const first = parseEnpsHtml(html);
        const second = parseEnpsHtml(html);
        expect(first).toEqual(second);
        expect(first.sections.map((section) => section.heading)).toEqual([
            'SECOND STORY-INTRO',
            'FIRST STORY-BETA',
        ]);
    });
});
