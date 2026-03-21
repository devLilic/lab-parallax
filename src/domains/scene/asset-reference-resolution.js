function normalizePathSeparators(path) {
    return path.replaceAll('\\', '/');
}
function getDirectoryPath(filePath) {
    const normalizedFilePath = normalizePathSeparators(filePath);
    const lastSeparatorIndex = normalizedFilePath.lastIndexOf('/');
    if (lastSeparatorIndex === -1) {
        return '';
    }
    return normalizedFilePath.slice(0, lastSeparatorIndex);
}
function trimCurrentDirectoryPrefix(path) {
    if (path.startsWith('./')) {
        return path.slice(2);
    }
    return path;
}
function normalizeRelativePath(path) {
    const segments = normalizePathSeparators(path)
        .split('/')
        .filter((segment) => segment.length > 0 && segment !== '.');
    const normalizedSegments = [];
    for (const segment of segments) {
        if (segment === '..') {
            normalizedSegments.pop();
            continue;
        }
        normalizedSegments.push(segment);
    }
    return normalizedSegments.join('/');
}
function hasWindowsDrivePrefix(path) {
    return /^[A-Za-z]:\//.test(normalizePathSeparators(path));
}
export function toRelativeAssetReference(projectFilePath, assetFilePath) {
    const normalizedAssetFilePath = normalizePathSeparators(assetFilePath);
    if (!hasWindowsDrivePrefix(normalizedAssetFilePath)) {
        return normalizeRelativePath(trimCurrentDirectoryPrefix(normalizedAssetFilePath));
    }
    const projectDirectoryPath = getDirectoryPath(projectFilePath);
    const normalizedProjectDirectoryPath = normalizePathSeparators(projectDirectoryPath);
    if (normalizedAssetFilePath.startsWith(`${normalizedProjectDirectoryPath}/`)) {
        const relativePath = normalizedAssetFilePath.slice(normalizedProjectDirectoryPath.length + 1);
        return normalizeRelativePath(relativePath);
    }
    return normalizeRelativePath(normalizedAssetFilePath);
}
export function resolveAssetReference(projectFilePath, assetReference) {
    const normalizedAssetReference = normalizeRelativePath(trimCurrentDirectoryPrefix(assetReference));
    if (hasWindowsDrivePrefix(normalizedAssetReference)) {
        return normalizedAssetReference;
    }
    const projectDirectoryPath = normalizePathSeparators(getDirectoryPath(projectFilePath));
    if (projectDirectoryPath === '') {
        return normalizedAssetReference;
    }
    return `${projectDirectoryPath}/${normalizedAssetReference}`;
}
