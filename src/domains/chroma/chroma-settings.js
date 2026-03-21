const HEX_COLOR_PATTERN = /^#[0-9a-fA-F]{6}$/;
function clampUnitValue(value) {
    return Math.min(Math.max(value, 0), 1);
}
function isRecord(value) {
    return typeof value === 'object' && value !== null;
}
export function createDefaultChromaKeySettings() {
    return {
        enabled: false,
        keyColor: '#00ff00',
        similarity: 0.4,
        smoothness: 0.12,
        spill: 0.18,
    };
}
export function validateChromaKeySettings(settings) {
    if (!isRecord(settings)) {
        throw new Error('Chroma settings must be an object.');
    }
    const defaults = createDefaultChromaKeySettings();
    const keyColor = typeof settings.keyColor === 'string' ? settings.keyColor.toLowerCase() : defaults.keyColor;
    if (!HEX_COLOR_PATTERN.test(keyColor)) {
        throw new Error('Chroma key color must be a 6-digit hex color.');
    }
    return {
        enabled: typeof settings.enabled === 'boolean' ? settings.enabled : defaults.enabled,
        keyColor,
        similarity: clampUnitValue(typeof settings.similarity === 'number' ? settings.similarity : defaults.similarity),
        smoothness: clampUnitValue(typeof settings.smoothness === 'number' ? settings.smoothness : defaults.smoothness),
        spill: clampUnitValue(typeof settings.spill === 'number' ? settings.spill : defaults.spill),
    };
}
