// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const src = path.resolve(import.meta.dirname, '../src');
const FIXED_COLOUR = /#[\da-f]{3,8}\b|\b(?:white|black)\b|\bdark:/iu;

const files = readdirSync(src, { recursive: true, encoding: 'utf8' }).filter((file) =>
  /\.tsx?$/u.test(file),
);

describe('fixed colours', () => {
  it('should be found by the pattern', () => {
    ['bg-black', 'text-white', 'bg-[#3d3d3d]', 'dark:flex'].forEach((className) =>
      expect(className).toMatch(FIXED_COLOUR),
    );
    expect('whitespace-nowrap').not.toMatch(FIXED_COLOUR);
  });

  it.each(files)('should not be in %s', (file) => {
    expect(readFileSync(path.join(src, file), 'utf8')).not.toMatch(FIXED_COLOUR);
  });
});
