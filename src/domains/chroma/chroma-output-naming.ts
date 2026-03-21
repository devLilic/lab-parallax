function normalizePathSeparators(path: string): string {
  return path.replaceAll('\\', '/')
}

function getNormalizedBaseName(sourcePath: string): string {
  const normalizedSourcePath = normalizePathSeparators(sourcePath)
  const fileName = normalizedSourcePath.slice(normalizedSourcePath.lastIndexOf('/') + 1)
  const extensionIndex = fileName.lastIndexOf('.')
  const rawBaseName = extensionIndex === -1 ? fileName : fileName.slice(0, extensionIndex)

  const normalizedBaseName = rawBaseName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

  return normalizedBaseName || 'asset'
}

export function buildChromaPreviewOutputName(
  sourcePath: string,
): string {
  return `${getNormalizedBaseName(sourcePath)}.chroma-preview.png`
}

export function buildChromaFinalOutputName(
  sourcePath: string,
): string {
  return `${getNormalizedBaseName(sourcePath)}.chroma-final.png`
}
