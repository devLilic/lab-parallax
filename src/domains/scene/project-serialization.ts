import type {
  EditableProject,
  ParallaxLayer,
  ParallaxScene,
  SerializedEditableProject,
} from './model'
import { validateParallaxMotionV1Script } from './movement-script-schema'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function deserializeLayer(layer: unknown): ParallaxLayer {
  if (!isRecord(layer)) {
    throw new Error('Project layers must be objects.')
  }

  if (
    layer.name !== 'background'
    && layer.name !== 'main'
    && layer.name !== 'details'
  ) {
    throw new Error('Project layers must use background, main, or details names.')
  }

  return {
    name: layer.name,
    prompt: typeof layer.prompt === 'string' ? layer.prompt : '',
    assetPath: typeof layer.assetPath === 'string' ? layer.assetPath : '',
    movement: validateParallaxMotionV1Script(
      layer.movement ?? { format: 'parallax-motion-v1', version: 1, timeline: [] },
    ),
  }
}

function deserializeScene(scene: unknown): ParallaxScene {
  if (!isRecord(scene)) {
    throw new Error('Project scenes must be objects.')
  }

  const layers = Array.isArray(scene.layers) ? scene.layers.map(deserializeLayer) : []

  if (layers.length !== 3) {
    throw new Error('Project scenes must contain exactly three layers.')
  }

  return {
    id: typeof scene.id === 'string' ? scene.id : '',
    title: typeof scene.title === 'string' ? scene.title : '',
    sourceItemId: typeof scene.sourceItemId === 'string' ? scene.sourceItemId : '',
    layers: [layers[0], layers[1], layers[2]],
  }
}

export function serializeEditableProject(
  project: EditableProject,
): SerializedEditableProject {
  return {
    schemaVersion: 1,
    sourceFilePath: project.sourceFilePath,
    playlist: project.playlist.map((item) => ({ ...item })),
    scenes: project.scenes.map((scene) => ({
      id: scene.id,
      title: scene.title,
      sourceItemId: scene.sourceItemId,
      layers: scene.layers.map((layer) => ({
        name: layer.name,
        prompt: layer.prompt,
        assetPath: layer.assetPath,
        movement: {
          format: layer.movement.format,
          version: layer.movement.version,
          timeline: layer.movement.timeline.map((entry) => ({ ...entry })),
        },
      })),
    })),
  }
}

export function deserializeEditableProject(
  payload: unknown,
): EditableProject {
  if (!isRecord(payload)) {
    throw new Error('Project payload must be an object.')
  }

  if (payload.schemaVersion !== 1) {
    throw new Error('Project schemaVersion must be 1.')
  }

  if (typeof payload.sourceFilePath !== 'string') {
    throw new Error('Project sourceFilePath must be a string.')
  }

  return {
    schemaVersion: 1,
    sourceFilePath: payload.sourceFilePath,
    playlist: Array.isArray(payload.playlist) ? payload.playlist.map((item) => ({ ...item })) : [],
    scenes: Array.isArray(payload.scenes) ? payload.scenes.map(deserializeScene) : [],
  }
}
