import { defineConfig } from '@internal/tsdown-config';

export default [
  defineConfig({
    entry: 'src/index.ts',
    dts: true,
    // One output file per source file, so only the header's carries 'use client'.
    unbundle: true,
    minify: false,
    clean: true,
    // `@pixpilot/shadcn` is published as ES modules only.
    format: ['esm'],
    platform: 'neutral',
    copy: ['src/theme.css'],
  }),
  defineConfig({
    entry: 'src/mcp-server.ts',
    dts: false,
    minify: false,
    clean: false,
    format: ['esm'],
    platform: 'node',
  }),
];
