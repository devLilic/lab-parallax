import type { ParallaxLayerName, ParallaxScene } from './model'

export type ParallaxScenePatch = {
  title?: string
  layers?: Array<{
    name: ParallaxLayerName
    prompt?: string
    assetPath?: string
  }>
}

export function patchParallaxScene(
  scene: ParallaxScene,
  patch: ParallaxScenePatch,
): ParallaxScene {
  const nextTitle = patch.title ?? scene.title
  const layerPatches = patch.layers ?? []

  let changed = nextTitle !== scene.title

  const layers = scene.layers.map((layer) => {
    const layerPatch = layerPatches.find((entry) => entry.name === layer.name)

    if (!layerPatch) {
      return layer
    }

    const nextPrompt = layerPatch.prompt ?? layer.prompt
    const nextAssetPath = layerPatch.assetPath ?? layer.assetPath

    if (nextPrompt === layer.prompt && nextAssetPath === layer.assetPath) {
      return layer
    }

    changed = true

    return {
      ...layer,
      prompt: nextPrompt,
      assetPath: nextAssetPath,
    }
  })

  if (!changed) {
    return scene
  }

  return {
    ...scene,
    title: nextTitle,
    layers: [layers[0], layers[1], layers[2]],
  }
}
