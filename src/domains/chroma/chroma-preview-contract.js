function parseHexColorChannel(value) {
    return Number.parseInt(value, 16);
}
export function mapChromaSettingsToPreviewParams(settings) {
    return {
        enabled: settings.enabled,
        keyColor: {
            r: parseHexColorChannel(settings.keyColor.slice(1, 3)),
            g: parseHexColorChannel(settings.keyColor.slice(3, 5)),
            b: parseHexColorChannel(settings.keyColor.slice(5, 7)),
        },
        threshold: settings.similarity,
        feather: settings.smoothness,
        spillSuppression: settings.spill,
    };
}
