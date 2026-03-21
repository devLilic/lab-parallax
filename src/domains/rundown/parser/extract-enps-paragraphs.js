import { stripHtmlTags } from '@shared/utils/strip-html-tags';
import { normalizeEnpsText } from './normalize-enps-text';
export function extractEnpsParagraphs(sectionMarkup) {
    const paragraphs = [];
    const paragraphPattern = /<P\b[^>]*>([\s\S]*?)(?=<P\b|<FONT\b|<HR\b|<\/DIV>|$)/gi;
    for (const match of sectionMarkup.matchAll(paragraphPattern)) {
        const text = normalizeEnpsText(stripHtmlTags(match[1]));
        if (text) {
            paragraphs.push(text);
        }
    }
    return paragraphs;
}
