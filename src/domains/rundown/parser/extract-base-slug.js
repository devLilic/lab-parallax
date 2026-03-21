import { classifySectionKind } from './classify-section-kind';
import { normalizeWhitespace } from '@shared/utils/normalize-whitespace';
export function extractBaseSlug(heading) {
    const normalizedHeading = normalizeWhitespace(heading);
    const kind = classifySectionKind(normalizedHeading);
    if (kind.family === 'utility') {
        if (kind.variant === 'PA') {
            return 'PA';
        }
        const utilityMatch = normalizedHeading.match(/^(HEADLINES|METEO)(?:-[A-Z]+)?$/);
        if (utilityMatch) {
            return utilityMatch[1];
        }
        return normalizedHeading;
    }
    return normalizedHeading.replace(/-(INTRO|BETA|OFF|LIVE|SNC)$/, '');
}
