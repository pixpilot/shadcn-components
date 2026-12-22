#!/usr/bin/env node
import process from 'node:process';
import { startComponentMcpServer } from '@internal/mcp/server';
import { version } from '../package.json';
import { mcpRegistry } from './generated/mcp-registry';

startComponentMcpServer({
  packageName: '@pixpilot/shadcn-dashboard',
  packageVersion: version,
  registry: mcpRegistry,
}).catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  process.stderr.write(
    `Failed to start @pixpilot/shadcn-dashboard MCP server: ${message}\n`,
  );
  process.exit(1);
});
