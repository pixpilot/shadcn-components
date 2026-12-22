import { describe, expect, it } from 'vitest';
import * as dashboard from '../src';
import { mcpRegistry } from '../src/generated/mcp-registry';

describe('mcp registry coverage', () => {
  it('should document every export', () => {
    // If this fails, add the export to an mcp.ts under src/mcp and run
    // `pnpm run mcp:generate`.
    const documented = JSON.stringify(mcpRegistry);
    const missing = Object.keys(dashboard).filter(
      (name) => !new RegExp(`\\b${name}\\b`, 'u').test(documented),
    );

    expect(missing).toEqual([]);
  });
});
