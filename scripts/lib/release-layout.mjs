/**
 * Defines the source and archive layout for the three published installers.
 * @since 2.0.0
 * @why Repository layout changes must preserve the paths used by installed plugins.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../../', import.meta.url));
export const skillName = 'phpstorm-mcp';
export const skillPath = `skills/${skillName}`;
export const pluginFormats = ['codex', 'claude'].map((host) => ({
  host,
  source: `packaging/${host}-plugin/.${host}-plugin/plugin.json`,
  manifest: `.${host}-plugin/plugin.json`
}));

const runtimeDirectories = new Set(['references', 'assets', 'scripts', 'templates']);
const excluded = /^(?:docs|dist|tmp|node_modules|tests?(?:-fixtures)?|fixtures|private(?:-research)?|research|vendor)$/i;
const portableName = /^[a-z0-9][a-z0-9_.-]*$/i;
const windowsReservedName = /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i;
const forbiddenExtension = /\.(?:key|pem|pfx|p12|env|log|trace)$/i;
const textExtensions = new Set(['.md', '.json', '.jsonc', '.txt', '.yaml', '.yml', '.sh', '.ps1', '.js', '.mjs', '.php']);
const forbiddenText = [
  /(?:[A-Z]:[\\/]Users[\\/]|\/Users\/|\/home\/)[A-Za-z0-9_-]+[\\/]/i,
  /(?:github_pat_|gh[pousr]_)[A-Za-z0-9_]{20,}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /\.template\//
];

/**
 * Opens an output directory after checking its existing path ancestry.
 * @param {string} destination Requested path for generated output.
 * @param {boolean} exclusive Whether the final directory must be new.
 * @returns {string} Absolute output directory.
 * @throws {Error} When the destination traverses a link or a non-directory.
 * @sideEffects Creates missing directories only after validating the existing ancestor.
 */
export function prepareOutputDirectory(destination, exclusive = false) {
  const directory = path.resolve(destination);
  const parent = exclusive ? path.dirname(directory) : directory;
  let ancestor = parent;
  let entry = fs.lstatSync(ancestor, { throwIfNoEntry: false });
  while (!entry) {
    const next = path.dirname(ancestor);
    if (next === ancestor) {
      throw new Error('The output path has no existing directory ancestor.');
    }
    ancestor = next;
    entry = fs.lstatSync(ancestor, { throwIfNoEntry: false });
  }
  if (!entry.isDirectory() || fs.realpathSync(ancestor) !== ancestor) {
    throw new Error('The output directory cannot be reached through a link or a non-directory.');
  }
  fs.mkdirSync(parent, { recursive: true });
  if (exclusive) {
    fs.mkdirSync(directory);
  }
  return directory;
}

/**
 * Validates the single runtime source and reads its canonical package bytes.
 * @returns {Map<string, Buffer>} File names relative to the installed skill directory.
 * @throws {Error} When the runtime tree is missing, ambiguous, or contains an excluded entry.
 */
export function readRuntime() {
  const skillsRoot = path.join(root, 'skills');
  if (!fs.lstatSync(skillsRoot).isDirectory()) {
    throw new Error('skills/ must be a regular directory.');
  }
  const candidates = fs.readdirSync(skillsRoot, { withFileTypes: true });
  if (candidates.length !== 1 || candidates[0].name !== skillName || !candidates[0].isDirectory()) {
    throw new Error(`Expected the sole canonical runtime at ${skillPath}/SKILL.md.`);
  }
  if (fs.existsSync(path.join(root, 'src', 'SKILL.md'))) {
    throw new Error('Remove the competing legacy src/SKILL.md entry point.');
  }

  const files = readRuntimeDirectory(path.join(root, skillPath), '');
  const entry = files.get('SKILL.md');
  if (!entry) {
    throw new Error(`Missing ${skillPath}/SKILL.md.`);
  }
  const frontmatter = /^---\n([\s\S]+?)\n---(?:\n|$)/.exec(entry.toString('utf8'))?.[1];
  if (!frontmatter || !new RegExp(`^name: ${skillName}$`, 'm').test(frontmatter)) {
    throw new Error(`The skill frontmatter must declare name: ${skillName}.`);
  }
  if (/(?:^|[{,])\s*['"]?github-[\w-]+['"]?\s*:/m.test(frontmatter)) {
    throw new Error('Keep generated GitHub provenance out of the source frontmatter.');
  }
  return files;
}

function readRuntimeDirectory(directory, prefix, files = new Map()) {
  const names = new Set();
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    const comparisonName = entry.name.toLowerCase();
    if (!portableName.test(entry.name) || windowsReservedName.test(entry.name) || entry.name.endsWith('.') || excluded.test(entry.name) || forbiddenExtension.test(entry.name) || names.has(comparisonName)) {
      throw new Error(`Unsafe or excluded runtime path: ${relative}.`);
    }
    names.add(comparisonName);
    if (!prefix && (entry.isDirectory() ? !runtimeDirectories.has(entry.name) : entry.name !== 'SKILL.md')) {
      throw new Error(`Unexpected file or directory at the skill root: ${relative}.`);
    }
    if (/^SKILL\.md$/i.test(entry.name) && relative !== 'SKILL.md') {
      throw new Error(`Competing skill entry point: ${relative}.`);
    }
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      readRuntimeDirectory(absolute, relative, files);
    } else if (entry.isFile()) {
      files.set(relative, readPackageFile(absolute));
    } else {
      throw new Error(`Unsupported runtime entry: ${relative}.`);
    }
  }
  return files;
}

function readPackageFile(file) {
  const realRoot = fs.realpathSync(root);
  const realFile = fs.realpathSync(file);
  if (realFile !== path.join(realRoot, path.relative(root, file)) || !fs.lstatSync(file).isFile()) {
    throw new Error(`Expected a regular source file without symbolic links: ${path.relative(root, file)}.`);
  }
  const bytes = fs.readFileSync(file);
  if (!textExtensions.has(path.extname(file).toLowerCase())) {
    return bytes;
  }
  const text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes).replace(/\r\n/g, '\n');
  if (text.startsWith('\uFEFF') || text.includes('\r') || forbiddenText.some((pattern) => pattern.test(text))) {
    throw new Error(`Prohibited text or line endings in ${path.relative(root, file)}.`);
  }
  return Buffer.from(text);
}

/**
 * Reads version metadata shared by the validator and package commands.
 * @param {string|undefined} requestedTag Optional explicit tag that must equal the prepared version.
 * @returns {{version: string, tag: string, manifests: Map<string, Buffer>}} Matched release version and manifests.
 * @throws {Error} When the version, notes, or manifests disagree.
 */
export function readRelease(requestedTag) {
  const { version } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  if (typeof version !== 'string' || !/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version)) {
    throw new Error('package.json must declare a stable X.Y.Z version.');
  }
  const tag = `v${version}`;
  if (requestedTag !== undefined && requestedTag !== tag) {
    throw new Error(`Package tag must match package.json (${tag}). Received ${requestedTag}.`);
  }
  const prepared = fs.readFileSync(path.join(root, 'docs', 'VERSION.md'), 'utf8')
    .match(/^The current prepared release version is `([^`]+)`\./m)?.[1];
  if (prepared !== version) {
    throw new Error(`docs/VERSION.md must state the prepared package version ${version}.`);
  }
  const changelog = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8').split(/\r?\n/);
  if (!changelog.some((line) => line.startsWith(`## [${tag}]`))) {
    throw new Error(`Missing changelog heading for ${tag}.`);
  }
  if (!fs.readFileSync(path.join(root, 'docs', 'releases', `${tag}.md`), 'utf8').trim()) {
    throw new Error(`Missing or empty release notes for ${tag}.`);
  }
  const manifests = new Map();
  for (const { host, source } of pluginFormats) {
    const bytes = readPackageFile(path.join(root, source));
    const manifest = JSON.parse(bytes.toString('utf8'));
    if (manifest.name !== skillName || manifest.version !== version || typeof manifest.description !== 'string' || !manifest.description.trim() || manifest.license !== 'MIT') {
      throw new Error(`${source} must identify ${skillName} ${version} and include its description and license.`);
    }
    if (host === 'codex' && manifest.skills !== './skills/') {
      throw new Error(`${source} must load skills from ./skills/.`);
    }
    if (host === 'claude' && (typeof manifest.displayName !== 'string' || !manifest.displayName.trim())) {
      throw new Error(`${source} must include displayName.`);
    }
    manifests.set(host, bytes);
  }
  return { version, tag, manifests };
}
