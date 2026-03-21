export function stripHtmlTags(value) {
    return value.replace(/<[^>]+>/g, '');
}
