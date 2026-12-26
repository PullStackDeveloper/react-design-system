import { globSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const levels = [
  'atoms',
  'molecules',
  'organisms',
  'templates',
  'pages',
];

function levelOf(path: string) {
  return levels.findIndex((level) =>
    path.includes(`${level}/`),
  );
}

const files = globSync('src/*/*.tsx');

test.each(files)('%s looks down', (file) => {
  const code = readFileSync(file, 'utf8');
  const imports = [...code.matchAll(/from '(.+)'/g)];

  for (const [, path] of imports) {
    if (!path.startsWith('../')) continue;
    expect(levelOf(path), path)
      .toBeLessThanOrEqual(levelOf(file));
  }
});
