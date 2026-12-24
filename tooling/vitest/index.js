import { availableParallelism } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import defineConfig from '@pixpilot/dev-config/vitest';
import { mergeConfig } from 'vitest/config';

const dir = dirname(fileURLToPath(import.meta.url));

// Turbo tests several packages at once; uncapped, their workers together run out of memory.
const MAX_TEST_WORKERS = 4;

export default mergeConfig(defineConfig(), {
  test: {
    maxWorkers: Math.min(MAX_TEST_WORKERS, Math.max(1, availableParallelism() - 1)),
  },
  resolve: {
    alias: {
      '@': resolve(dir, '../../packages/shadcn/src'),
    },
  },
});
