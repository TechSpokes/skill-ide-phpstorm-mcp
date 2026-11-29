/**
 * Computes the closed set of package bytes used by build and verification.
 * @since 2.0.0
 * @see ../../docs/RELEASING.md for the independent archive checks.
 */
import { createHash } from 'node:crypto';
import { pluginFormats, readRelease, readRuntime, skillName } from './release-layout.mjs';
import { createStoredZip } from './stored-zip.mjs';

/**
 * Builds the legacy-compatible archive layouts from the prepared source.
 * @param {string|undefined} requestedTag Requested version, if supplied by the caller.
 * @returns {{tag: string, assets: Map<string, Buffer>}} The three archives and SHA256SUMS.
 * @throws {Error} When the source or version cannot be packaged.
 */
export function buildReleaseAssets(requestedTag) {
  const { tag, manifests } = readRelease(requestedTag);
  const runtime = readRuntime();
  const assets = new Map();
  assets.set(`${skillName}-${tag}.zip`, createStoredZip(withPrefix(runtime, skillName)));
  for (const { host, manifest } of pluginFormats) {
    const wrapper = `${skillName}-${host}-plugin`;
    const entries = withPrefix(runtime, `${wrapper}/skills/${skillName}`);
    entries.set(`${wrapper}/${manifest}`, manifests.get(host));
    assets.set(`${wrapper}-${tag}.zip`, createStoredZip(entries));
  }

  const checksumLines = [...assets.keys()].sort().map((filename) => {
    const checksum = createHash('sha256').update(assets.get(filename)).digest('hex');
    return `${checksum}  ${filename}`;
  });
  assets.set('SHA256SUMS', Buffer.from(`${checksumLines.join('\n')}\n`));
  return { tag, assets };
}

function withPrefix(runtime, prefix) {
  return new Map([...runtime].map(([name, bytes]) => [`${prefix}/${name}`, bytes]));
}
