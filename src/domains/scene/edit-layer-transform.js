function upsertTimelineValue(scene, layerName, action, value) {
    return {
        ...scene,
        layers: scene.layers.map((layer) => {
            if (layer.name !== layerName) {
                return layer;
            }
            const filteredTimeline = layer.movement.timeline.filter((entry) => !(entry.target === layer.name && entry.action === action && entry.at === 0));
            return {
                ...layer,
                movement: {
                    ...layer.movement,
                    timeline: [
                        ...filteredTimeline,
                        {
                            at: 0,
                            target: layer.name,
                            action,
                            value: String(value),
                        },
                    ].sort((left, right) => left.at - right.at),
                },
            };
        }),
    };
}
function clampOpacity(opacity) {
    return Math.min(Math.max(opacity, 0), 1);
}
export function updateLayerPosition(scene, input) {
    const withX = upsertTimelineValue(scene, input.layerName, 'pan-x', input.x);
    return upsertTimelineValue(withX, input.layerName, 'drift-y', input.y);
}
export function updateLayerOpacity(scene, input) {
    return upsertTimelineValue(scene, input.layerName, 'opacity', clampOpacity(input.opacity));
}
