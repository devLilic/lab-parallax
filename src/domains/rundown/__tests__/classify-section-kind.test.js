import { describe, expect, test } from 'vitest';
import { classifySectionKind } from '../classify-section-kind';
describe('classifySectionKind', () => {
    test.each([
        ['MD SITUATIE NISTRU LUNI-INTRO', { family: 'story', variant: 'INTRO', isStory: true, isUtility: false }],
        ['MD SITUATIE NISTRU LUNI-BETA', { family: 'story', variant: 'BETA', isStory: true, isUtility: false }],
        ['MD INSCRIERI LA SCOALA OFF-OFF', { family: 'story', variant: 'OFF', isStory: true, isUtility: false }],
        ['MD SITUATIE NISTRU LUNI-LIVE', { family: 'story', variant: 'LIVE', isStory: true, isUtility: false }],
        ['MD ACCIDENT STRASENI-SNC', { family: 'story', variant: 'SNC', isStory: true, isUtility: false }],
    ])('classifies story sections for %s', (heading, expected) => {
        expect(classifySectionKind(heading)).toEqual(expected);
    });
    test.each([
        ['HEADLINES-INTRO', { family: 'utility', variant: 'HEADLINES', isStory: false, isUtility: true }],
        ['HEADLINES-BETA', { family: 'utility', variant: 'HEADLINES', isStory: false, isUtility: true }],
        ['TEASE OSCAR', { family: 'utility', variant: 'TEASE', isStory: false, isUtility: true }],
        ['GENERIC IN', { family: 'utility', variant: 'GENERIC', isStory: false, isUtility: true }],
        ['GENERIC OUT', { family: 'utility', variant: 'GENERIC', isStory: false, isUtility: true }],
        ['METEO-INTRO', { family: 'utility', variant: 'METEO', isStory: false, isUtility: true }],
        ['PA-INTRO', { family: 'utility', variant: 'PA', isStory: false, isUtility: true }],
    ])('classifies utility sections for %s', (heading, expected) => {
        expect(classifySectionKind(heading)).toEqual(expected);
    });
});
