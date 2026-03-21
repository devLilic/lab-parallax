function normalizePathSeparators(path: string): string {
  return path.replaceAll('\\', '/')
}

function getDirectoryPath(filePath: string): string {
  const normalizedFilePath = normalizePathSeparators(filePath)
  const lastSeparatorIndex = normalizedFilePath.lastIndexOf('/')

  if (lastSeparatorIndex === -1) {
    return ''
  }

  return normalizedFilePath.slice(0, lastSeparatorIndex)
}

function trimCurrentDirectoryPrefix(path: string): string {
  if (path.startsWith('./')) {
    return path.slice(2)
  }

  return path
}

function normalizeRelativePath(path: string): string {
  const segments = normalizePathSeparators(path)
    .split('/')
    .filter((segment) => segment.length > 0 && segment !== '.')

  const normalizedSegments: string[] = []

  for (const segment of segments) {
    if (segment === '..') {
      normalizedSegments.pop()
      continue
    }

    normalizedSegments.push(segment)
  }

  return normalizedSegments.join('/')
}

function hasWindowsDrivePrefix(path: string): boolean {
  return /^[A-Za-z]:\//.test(normalizePathSeparators(path))
}

export function toRelativeAssetReference(
  projectFilePath: string,
  assetFilePath: string,
): string {
  const normalizedAssetFilePath = normalizePathSeparators(assetFilePath)

  if (!hasWindowsDrivePrefix(normalizedAssetFilePath)) {
    return normalizeRelativePath(trimCurrentDirectoryPrefix(normalizedAssetFilePath))
  }

  const projectDirectoryPath = getDirectoryPath(projectFilePath)
  const normalizedProjectDirectoryPath = normalizePathSeparators(projectDirectoryPath)

  if (normalizedAssetFilePath.startsWith(`${normalizedProjectDirectoryPath}/`)) {
    const relativePath = normalizedAssetFilePath.slice(normalizedProjectDirectoryPath.length + 1)

    return normalizeRelativePath(relativePath)
  }

  return normalizeRelativePath(normalizedAssetFilePath)
}

export function resolveAssetReference(
  projectFilePath: string,
  assetReference: string,
): string {
  const normalizedAssetReference = normalizeRelativePath(trimCurrentDirectoryPrefix(assetReference))

  if (hasWindowsDrivePrefix(normalizedAssetReference)) {
    return normalizedAssetReference
  }

  const projectDirectoryPath = normalizePathSeparators(getDirectoryPath(projectFilePath))

  if (projectDirectoryPath === '') {
    return normalizedAssetReference
  }

  return `${projectDirectoryPath}/${normalizedAssetReference}`
}
