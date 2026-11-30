/**
 * Verifies skill contents and the provenance written by GitHub CLI.
 * @since 2.0.0
 * @constraints Run from a checkout of the version expected in the isolated installation.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { readRelease, readRuntime, root, skillName, skillPath } from './lib/release-layout.mjs';

const repository = 'https://github.com/TechSpokes/skill-ide-phpstorm-mcp';
const [installRoot, mode, requestedTag] = process.argv.slice(2);
if (!installRoot || !['local', 'pinned', 'versionless'].includes(mode)) {
  throw new Error('Usage: node scripts/verify-skill-install.mjs <install-root> <local|pinned|versionless> [tag]');
}
const { tag } = readRelease(requestedTag);
const installed = path.resolve(installRoot, skillName);
const actual = new Map();
readInstalledDirectory(installed, '');

const source = readRuntime();
if (actual.size !== source.size) {
  throw new Error('Installed file count differs from the canonical runtime.');
}
for (const [file, bytes] of source) {
  const installedBytes = actual.get(file);
  if (!installedBytes) {
    throw new Error(`Installed runtime file is missing: ${file}.`);
  }
  if (file === 'SKILL.md') {
    continue;
  }
  const expectedBytes = mode === 'local' ? fs.readFileSync(path.join(root, skillPath, file)) : bytes;
  if (!installedBytes.equals(expectedBytes)) {
    throw new Error(`Installed runtime differs from the source: ${file}.`);
  }
}

const installedEntry = splitEntryPoint(actual.get('SKILL.md'));
const sourceEntry = splitEntryPoint(source.get('SKILL.md'));
if (installedEntry.body.trim() !== sourceEntry.body.trim()) {
  throw new Error('Installed SKILL.md instructions differ from the canonical content.');
}

for (const field of ['name', 'description', 'license']) {
  const expectedValue = readField(sourceEntry.frontmatter, field);
  if (!expectedValue || readField(installedEntry.frontmatter, field) !== expectedValue) {
    throw new Error(`Installed frontmatter field ${field} differs from the canonical source.`);
  }
}

const provenance = new Map([...installedEntry.frontmatter.matchAll(/^ +(github-[a-z-]+|local-path):[ \t]*([^\n]+)$/gm)]
  .map(([, key, value]) => [key, unquote(value)]));
if (mode === 'local') {
  const localPath = provenance.get('local-path');
  if (provenance.size !== 1 || !localPath || path.resolve(root, localPath) !== path.join(root, skillPath)) {
    throw new Error('Installed local-path did not match the canonical skill directory.');
  }
} else {
  const expectedTree = execFileSync('git', ['rev-parse', `HEAD:${skillPath}`], { cwd: root, encoding: 'utf8' }).trim();
  const expected = new Map([
    ['github-repo', repository],
    ['github-ref', `refs/tags/${tag}`],
    ['github-path', skillPath],
    ['github-tree-sha', expectedTree],
    ['github-pinned', mode === 'pinned' ? `refs/tags/${tag}` : undefined]
  ]);
  for (const [key, value] of expected) {
    if (provenance.get(key) !== value) {
      throw new Error(`Installed ${key} did not match the requested installation.`);
    }
  }
}
console.log(`Verified ${mode} ${skillName} ${tag} installation and provenance.`);

function splitEntryPoint(bytes) {
  const entry = /^---\n([\s\S]+?)\n---\n([\s\S]*)$/.exec(bytes.toString('utf8').replace(/\r\n/g, '\n'));
  if (!entry) {
    throw new Error('Missing skill frontmatter or instructions.');
  }
  return { frontmatter: entry[1], body: entry[2] };
}

function readField(frontmatter, field) {
  const value = new RegExp(`^${field}: +([^\\n]+)$`, 'm').exec(frontmatter)?.[1];
  return value === undefined ? undefined : unquote(value);
}

function unquote(value) {
  return value.trim().replace(/^['"]|['"]$/g, '');
}

function readInstalledDirectory(directory, prefix) {
  if (!fs.lstatSync(directory).isDirectory()) {
    throw new Error('The installed skill path must be a regular directory.');
  }
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      readInstalledDirectory(file, relative);
    } else if (entry.isFile()) {
      actual.set(relative, fs.readFileSync(file));
    } else {
      throw new Error(`Unexpected installed entry: ${relative}.`);
    }
  }
}
