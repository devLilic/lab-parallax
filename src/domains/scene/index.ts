export {
  resolveAssetReference,
  toRelativeAssetReference,
} from './asset-reference-resolution'
export {
  deserializeEditableProject,
  serializeEditableProject,
} from './project-serialization'
export {
  createParallaxSceneFromPlaylistItem,
} from './scene-model'
export {
  updateLayerOpacity,
  updateLayerPosition,
} from './edit-layer-transform'
export {
  updateLayerMotion,
  type LayerMotionDirection,
} from './edit-layer-motion'
export {
  patchParallaxScene,
  type ParallaxScenePatch,
} from './scene-patcher'
export {
  resolveLayerFrameState,
  type ResolvedLayerFrameState,
} from './resolve-layer-frame-state'
export {
  advanceTimeline,
  createTimelineState,
  seekTimeline,
  setTimelinePlaying,
  type TimelineState,
} from './timeline-logic'
export {
  clampPlayheadFrame,
  frameToTime,
  timeToFrame,
} from './playhead-mapping'
export {
  validateParallaxMotionV1Script,
} from './movement-script-schema'
export type {
  ParallaxMotionV1Script,
} from './movement-script-schema'
export type {
  EditableProject,
  ParallaxLayer,
  ParallaxLayerName,
  ParallaxScene,
  SerializedEditableProject,
} from './model'
