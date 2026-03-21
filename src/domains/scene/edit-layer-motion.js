function clampAmplitude(amplitude) {
    return Math.min(Math.max(amplitude, 0), 100);
}
export function updateLayerMotion(scene, input) {
    const amplitude = clampAmplitude(input.amplitude);
    return {
        ...scene,
        layers: scene.layers.map((layer) => {
            if (layer.name !== input.layerName) {
                return layer;
            }
            const filteredTimeline = layer.movement.timeline.filter((entry) => !(entry.target === layer.name && entry.at === 1 && (entry.action === 'pan-x' || entry.action === 'drift-y')));
            const motionEntry = input.direction === 'left'
                ? { at: 1, target: layer.name, action: 'pan-x', value: String(-amplitude) }
                : input.direction === 'right'
                    ? { at: 1, target: layer.name, action: 'pan-x', value: String(amplitude) }
                    : input.direction === 'up'
                        ? { at: 1, target: layer.name, action: 'drift-y', value: String(-amplitude) }
                        : { at: 1, target: layer.name, action: 'drift-y', value: String(amplitude) };
            return {
                ...layer,
                movement: {
                    ...layer.movement,
                    timeline: [...filteredTimeline, motionEntry].sort((left, right) => left.at - right.at),
                },
            };
        }),
    };
}
