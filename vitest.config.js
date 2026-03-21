import path from 'node:path';
import { defineConfig } from 'vitest/config';
const srcPath = path.resolve(__dirname, 'src');
export default defineConfig({
    resolve: {
        alias: {
            '@': srcPath,
            '@app': path.join(srcPath, 'app'),
            '@domains': path.join(srcPath, 'domains'),
            '@features': path.join(srcPath, 'features'),
            '@shared': path.join(srcPath, 'shared'),
            '@ui': path.join(srcPath, 'ui')
        },
    },
    test: {
        root: __dirname,
        environment: 'node',
        include: [
            'test/unit/**/*.{test,spec}.?(c|m)[jt]s?(x)',
            'src/**/*.{test,spec}.?(c|m)[jt]s?(x)',
        ],
        testTimeout: 1000 * 29,
    },
});
