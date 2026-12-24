import { defineMcpRegistryConfig } from '@internal/mcp/generate-mcp-registry';

/**
 * Configuration for the MCP registry generator (`pnpm run mcp:generate`).
 *
 * The components are single files in `src/components`, while the generator wants
 * one folder per entry, so the metadata sits in `src/mcp/<component>/mcp.ts`.
 * `test/mcp-registry.test.ts` checks that every exported component is covered.
 */
export default defineMcpRegistryConfig({
  componentsDir: 'mcp',
});
