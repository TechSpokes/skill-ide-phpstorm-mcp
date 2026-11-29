/**
 * Stages host catalogs and the shared plugin tree for an approved release channel.
 * @since 2.0.0
 * @constraints Writes a new directory only and does not push or install a marketplace.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pluginFormats, prepareOutputDirectory, readRelease, readRuntime, skillName } from './lib/release-layout.mjs';

const [destination, requestedTag] = process.argv.slice(2);
if (!destination) {
  throw new Error('Usage: npm run marketplace:stage -- <new-directory> [tag]');
}
const { tag, version, manifests } = readRelease(requestedTag);
const runtime = readRuntime();
const native = JSON.parse(manifests.get('codex').toString('utf8'));
const { description, author, homepage, repository, license, keywords } = native;
const marketplace = 'techspokes-phpstorm';
const pluginDirectory = `plugins/${skillName}`;

const output = prepareOutputDirectory(destination, true);
for (const [file, bytes] of runtime) {
  write(`${pluginDirectory}/skills/${skillName}/${file}`, bytes);
}
for (const { host, manifest } of pluginFormats) {
  write(`${pluginDirectory}/${manifest}`, manifests.get(host));
}

writeJson(`${pluginDirectory}/plugin.json`, {
  $schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',
  name: skillName,
  version,
  description,
  author,
  homepage,
  repository,
  license,
  keywords,
  extensions: {
    'com.openai': {
      interface: {
        ...native.interface,
        shortDescription: 'PhpStorm MCP workflows'
      }
    }
  }
});

writeJson('.agents/plugins/marketplace.json', {
  name: marketplace,
  interface: { displayName: 'TechSpokes PhpStorm' },
  plugins: [{
    name: skillName,
    source: { source: 'local', path: `./${pluginDirectory}` },
    policy: { installation: 'AVAILABLE', authentication: 'ON_INSTALL' },
    category: 'Developer Tools'
  }]
});
writeJson('.claude-plugin/marketplace.json', {
  name: marketplace,
  owner: { name: 'TechSpokes' },
  plugins: [{ name: skillName, source: `./${pluginDirectory}` }]
});

console.log(`Staged the ${marketplace} marketplace source for ${tag}.`);

function write(relative, contents) {
  const target = path.join(output, relative);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, contents, { flag: 'wx' });
}

function writeJson(relative, value) {
  write(relative, `${JSON.stringify(value, null, 2)}\n`);
}
