/**
 * Checks a local or downloaded package set against the prepared source.
 * @since 2.0.0
 * @constraints Verification does not extract or execute archive entries.
 */
import fs from 'node:fs';
import path from 'node:path';
import { buildReleaseAssets } from './lib/release-assets.mjs';
import { root } from './lib/release-layout.mjs';

const [tag, destination] = process.argv.slice(2);
const { assets, tag: versionTag } = buildReleaseAssets(tag);
const directory = path.resolve(destination ?? path.join(root, 'dist', 'assets', versionTag));
const names = fs.readdirSync(directory);
if (names.length !== assets.size || names.some((name) => !assets.has(name))) {
  throw new Error('Expected exactly the three versioned ZIPs and SHA256SUMS.');
}

for (const [name, expected] of assets) {
  const file = path.join(directory, name);
  const entry = fs.lstatSync(file);
  if (!entry.isFile() || entry.size !== expected.length || !fs.readFileSync(file).equals(expected)) {
    throw new Error(`${name} differs from the canonical release asset.`);
  }
}

console.log(`Verified release assets for phpstorm-mcp ${versionTag}.`);
