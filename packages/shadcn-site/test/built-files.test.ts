// @vitest-environment node
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { build } from 'tsdown';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import config from '../tsdown.config';

const BUILD_TIMEOUT = 60_000;
const packageRoot = path.resolve(import.meta.dirname, '..');
const CLIENT_MARK = /^\s*['"]use client['"]/u;

describe('built files', () => {
  let outDir: string;
  const clientFiles: string[] = [];
  let files: string[] = [];

  beforeAll(async () => {
    outDir = await mkdtemp(path.join(tmpdir(), 'shadcn-site-'));
    await build({
      ...(Array.isArray(config) ? config[0] : config),
      config: false,
      cwd: packageRoot,
      outDir,
      dts: false,
      logLevel: 'silent',
    });
    files = await readdir(path.join(outDir, 'components'));
    await Promise.all(
      files.map(async (file) => {
        const code = await readFile(path.join(outDir, 'components', file), 'utf8');
        if (CLIENT_MARK.test(code)) clientFiles.push(file);
      }),
    );
  }, BUILD_TIMEOUT);

  afterAll(async () => rm(outDir, { recursive: true, force: true }));

  it('should mark only the header as a client component', async () => {
    expect(files).toContain('SiteShell.js');
    expect(clientFiles).toEqual(['SiteHeader.js']);
    expect(await readFile(path.join(outDir, 'index.js'), 'utf8')).not.toMatch(
      CLIENT_MARK,
    );
  });

  it('should hold the colours', async () => {
    expect(await readFile(path.join(outDir, 'theme.css'), 'utf8')).toContain(
      '--site-title',
    );
  });
});
