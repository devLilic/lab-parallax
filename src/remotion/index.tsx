import React from 'react'
import { Composition, registerRoot } from 'remotion'
import type { ParallaxScene } from '../domains/scene'
import { ParallaxSceneComposition } from './ParallaxSceneComposition'

const defaultScene: ParallaxScene = {
  id: 'DEFAULT-SCENE',
  title: 'Default Scene',
  sourceItemId: 'DEFAULT-SCENE',
  layers: [
    { name: 'background', prompt: 'Background', assetPath: '', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
    { name: 'main', prompt: 'Main', assetPath: '', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
    { name: 'details', prompt: 'Details', assetPath: '', movement: { format: 'parallax-motion-v1', version: 1, timeline: [] } },
  ],
}

function RemotionRoot() {
  return (
    <Composition
      id="ParallaxScene"
      component={ParallaxSceneComposition}
      durationInFrames={150}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{ scene: defaultScene }}
    />
  )
}

registerRoot(RemotionRoot)
