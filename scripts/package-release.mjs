/**
 * Writes the three installers and their checksum manifest.
 * @since 2.0.0
 * @constraints Only the named assets for the prepared version are written.
 */
import fs from 'node:fs';
import path from 'node:path';
import { buildReleaseAssets } from './lib/release-assets.mjs';
import { prepareOutputDirectory, root } from './lib/release-layout.mjs';

const [tag, destination] = process.argv.slice(2);
const { assets, tag: versionTag } = buildReleaseAssets(tag);
const output = prepareOutputDirectory(destination ?? path.join(root, 'dist', 'assets', versionTag));

for (const [name, bytes] of assets) {
  const target = path.join(output, name);
  const existing = fs.lstatSync(target, { throwIfNoEntry: false });
  if (existing && (!existing.isFile() || existing.nlink !== 1)) {
    throw new Error(`${name} must be a regular output file without links.`);
  }
  fs.writeFileSync(target, bytes);
}

console.log(`Packaged three release archives for phpstorm-mcp ${versionTag}.`);
