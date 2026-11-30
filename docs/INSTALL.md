# Install

## Installation Goal

Install release ZIP contents, not clone-time repository scaffolding. Keep `SKILL.md` and its support folders together so relative links from the skill entry point keep working.

Release ZIPs contain the runtime skill package and plugin manifests. They do not include repository docs, workflows, raw intake, local fixtures, temporary output, or private research.

## Get The Latest Release

Open the [latest GitHub release](https://github.com/TechSpokes/skill-ide-phpstorm-mcp/releases/latest) and download one ZIP asset.

- Download `phpstorm-mcp-vX.Y.Z.zip` for a direct skill-folder install.
- Download `phpstorm-mcp-codex-plugin-vX.Y.Z.zip` for Codex plugin installation when your host supports plugin ZIPs.
- Download `phpstorm-mcp-claude-plugin-vX.Y.Z.zip` for Claude plugin installation when your host supports plugin ZIPs.

Do not install the source repository ZIP from GitHub. It contains maintenance files that are not part of the runtime skill package.

Download `SHA256SUMS` from the same release. If you downloaded all three archives, run `sha256sum --check SHA256SUMS` from that download directory. For one archive on Windows, use `Get-FileHash -Algorithm SHA256 -LiteralPath <archive>` and compare the result with that archive's entry. From an exact-tag checkout, run `npm run release:verify-assets -- vX.Y.Z <download-directory>` to check all four files against their sources.

## Standalone Skill

Use the standalone release ZIP when the host accepts a skill folder directly.

The ZIP contains:

```text
phpstorm-mcp/
|-- SKILL.md
`-- references/
```

For repository-shared skills, prefer `.agents/skills/`. Extract the ZIP so the final path is `.agents/skills/phpstorm-mcp/SKILL.md`.

Codex scans `.agents/skills/` from the working directory up to the repository root. GitHub Copilot also reads `.agents/skills/`.

## Tool-Specific Locations

These locations also work when a project or user needs a host-specific installation.

- `.claude/skills/` for Claude Code project skills.
- `~/.claude/skills/` for personal Claude Code skills across projects.
- `.github/skills/` for GitHub Copilot.

Keep the top-level `phpstorm-mcp/` directory from the ZIP. Do not copy only `SKILL.md`; the files under `references/` are part of the installed skill.

## Install with GitHub CLI

Check `gh skill --help` on the installed CLI. Once v2.0.0 or later is published as latest, use `gh skill install TechSpokes/skill-ide-phpstorm-mcp phpstorm-mcp` in the intended project. Use `--pin refs/tags/v2.0.0` for a recorded pin to the exact tag. Use `gh skill update phpstorm-mcp --dry-run` to review updates to a versionless copy. [Install manual](https://cli.github.com/manual/gh_skill_install) and [update manual](https://cli.github.com/manual/gh_skill_update)

### Reinstall a legacy GitHub CLI copy

The old source entry point was `src/SKILL.md`. In a disposable v1.4.0 installation, GitHub CLI used `src` as both the install selector and folder name, and recorded `github-path: src`. The updater matches this recorded path. A dry run can report the old copy up to date when it does not find that path in the release.

Before replacement, inspect the installed `SKILL.md` for its source repository, ref, tree and path. Confirm the destination and preserve local edits before moving the approved old copy aside. Reserve `--force` for explicit recovery after inspecting the files it would overwrite.

For an isolated GitHub CLI staging install, use a disposable user profile as well as `--dir`. Remote installs can update the user-level `~/.agents/.skill-lock.json` even when `--dir` points to a temporary directory. Verify the staged folder and its `skills/phpstorm-mcp` provenance before replacing the live installation. [GitHub CLI installer](https://github.com/cli/cli/blob/v2.105.0/internal/skills/installer/installer.go#L75-L81) · [GitHub CLI lockfile](https://github.com/cli/cli/blob/v2.105.0/internal/skills/lockfile/lockfile.go#L42-L48)

## Codex Plugin

Use `phpstorm-mcp-codex-plugin-vX.Y.Z.zip` when installing through a Codex plugin-compatible host.

The ZIP contains:

```text
phpstorm-mcp-codex-plugin/
|-- .codex-plugin/
|   +-- plugin.json
+-- skills/
    +-- phpstorm-mcp/
```

Install the whole ZIP or extracted plugin directory according to your host's plugin instructions. The plugin manifest and `skills/` directory must stay together.

## Claude Plugin

Use `phpstorm-mcp-claude-plugin-vX.Y.Z.zip` when installing through a Claude plugin-compatible host.

The ZIP contains:

```text
phpstorm-mcp-claude-plugin/
|-- .claude-plugin/
|   +-- plugin.json
+-- skills/
    +-- phpstorm-mcp/
```

Install the whole ZIP or extracted plugin directory according to your host's plugin instructions. The plugin manifest and `skills/` directory must stay together.

## Marketplace installation and updates

`npm run marketplace:stage -- <new-directory> vX.Y.Z` generates the Git marketplace source, with a portable OpenAI manifest, native wrappers, and a single generated runtime directory. Use the verified source for the approved version. Promote it to the configured Git marketplace branch after validating the published release. Follow that branch in clients that should receive future versions. Use a fixed tag or commit for a deliberately pinned install.

| Host | Update path |
| --- | --- |
| ChatGPT workspace | Admin imports the GitHub marketplace. Daily sync or Sync now reads its configured source. |
| Local Codex | Refresh this Git marketplace with `codex plugin marketplace upgrade techspokes-phpstorm`. |
| Claude Code | Enable automatic updates or use `claude plugin update phpstorm-mcp@techspokes-phpstorm`. |
| Managed Claude | Use an eligible private or internal synced marketplace or an authorized workspace version upload. |

An eligible OpenAI workspace can migrate its same-name archive upload to the repository by setting its existing `pluginId` in the approved catalog entry. After migration, update that plugin through GitHub sync. Confirm the host's required permissions and verify a version change on a test installation before rollout. [ChatGPT Git sync](https://help.openai.com/en/articles/20001504-importing-and-syncing-plugin-marketplaces-from-github)

For other ZIP installations, use the host's upload or replacement controls. [Codex plugin commands](https://learn.chatgpt.com/docs/developer-commands#codex-plugin-marketplace) · [Claude Code updates](https://code.claude.com/docs/en/plugins/install#keep-plugins-updated) · [Claude organization marketplaces](https://support.claude.com/en/articles/13837433-manage-plugins-for-your-organization)

## After Installation

Open the target project in PhpStorm, make sure PhpStorm MCP is available to the coding agent, and ask the agent to use `phpstorm-mcp`.

PhpStorm's bundled MCP server supplies the connection and tools. This repository's plugin packages supply the instructions. JetBrains' separate PHP guidance plugin adds skills and optional hooks. Anthropic's Claude editor companion adds editor features such as context sharing. Neither optional plugin is required to use this skill with an already configured PhpStorm MCP connection.

The JetBrains inspection hook at revision `7d4ffef3d82784148c0ff09a31e8942040d258cb` reads `.tool_input.file_path` and calls `get_inspections` directly. Codex `apply_patch` events can supply `tool_input.command` instead, and some sessions expose the tool only through the router. Request scoped inspections explicitly when hook coverage is uncertain. Verify the active host and hook version before relying on automatic inspections. [JetBrains hook source](https://github.com/JetBrains/phpstorm-claude-marketplace/blob/7d4ffef3d82784148c0ff09a31e8942040d258cb/hooks/php-inspection-hook.sh) · [Codex hook contract](https://learn.chatgpt.com/docs/hooks#posttooluse) · [Claude editor companion](https://code.claude.com/docs/en/jetbrains)

Example request:

```text
Use the PhpStorm MCP skill to inspect this project, route IDE-owned context through PhpStorm MCP, and verify changes with terminal commands where needed.
```

## Local Validation

Run:

```bash
npm run validate
```

Package locally with:

```bash
npm run package -- vX.Y.Z
npm run release:verify-assets -- vX.Y.Z
```

When testing a local source install, specify `./skills/phpstorm-mcp` as the source directory with `--from-local` and use a disposable destination. Repository-wide discovery can find old generated copies under local staging directories. Use a clean checkout for a repository-wide publishing dry run.
