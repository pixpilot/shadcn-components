import { describe, expect, it } from 'vitest';
import * as site from '../src';
import { mcpRegistry } from '../src/generated/mcp-registry';

const names = Object.keys(mcpRegistry);

describe('mcp registry coverage', () => {
  it('should document every export', () => {
    // If this fails, add the export to an mcp.ts under src/mcp and run
    // `pnpm run mcp:generate`.
    const documented = JSON.stringify(mcpRegistry);
    const missing = Object.keys(site).filter(
      (name) => !new RegExp(`\\b${name}\\b`, 'u').test(documented),
    );

    expect(missing).toEqual([]);
  });

  it('should have an entry for every component', () => {
    const components = Object.keys(site).filter((name) => /^[A-Z]/u.test(name));

    // `ClassNames` stands for the exported class name strings.
    expect([...components, 'ClassNames'].sort()).toEqual([...names].sort());
  });

  it('should only relate entries that exist', () => {
    const related = Object.values(mcpRegistry).flatMap((meta) => meta.related ?? []);

    expect(related.filter((name) => !names.includes(name))).toEqual([]);
  });
});
