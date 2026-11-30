# PhpStorm MCP Skill

`phpstorm-mcp` helps coding agents use the same PhpStorm project context developers rely on.

PhpStorm is often used for PHP projects, mixed repositories, frontend applications, documentation sites, and tooling projects. Those projects still depend on IDE-owned context: configured runtimes, framework indexing, inspections, formatter rules, run configurations, database connections, and symbol graphs. When an agent sees only files and a shell, it can pick the wrong runtime, miss framework conventions, rename code by text, or make broad edits without enough evidence.

This skill gives the agent a practical rule: use PhpStorm MCP for IDE-owned semantic context, then use terminal tools for exact commands, raw output, fresh file scans, and process control.

## Quick Install

Download the current package from the [latest GitHub release](https://github.com/TechSpokes/skill-ide-phpstorm-mcp/releases/latest).

Choose one release asset:

- Use `phpstorm-mcp-vX.Y.Z.zip` when you want to install the skill folder directly into a project or personal skill directory.
- Use `phpstorm-mcp-codex-plugin-vX.Y.Z.zip` when your Codex host supports plugin ZIP installation.
- Use `phpstorm-mcp-claude-plugin-vX.Y.Z.zip` when your Claude host supports plugin ZIP installation.

For most repository installs, extract the standalone ZIP so the project contains `.agents/skills/phpstorm-mcp/SKILL.md`.

After installation, ask your coding agent to use `phpstorm-mcp` in a project that is open in PhpStorm and connected to PhpStorm MCP.

See the [installation guide](docs/INSTALL.md) for host-specific paths and updates.

## Why This Exists

Coding agents are useful in PhpStorm projects only when they work from the same project context as the developer.

That context often lives in PhpStorm: custom frameworks, package constraints, Laravel or Symfony conventions, WordPress and Magento structure, JavaScript and frontend tooling, test runners, static analysis tools, remote interpreters, Docker, WSL, SSH, and local database tooling. Developers also need explicit control over changes that can affect dependencies, databases, cleanup, formatting, VCS state, or generated files.

PhpStorm already tracks much of that project knowledge. `phpstorm-mcp` tells agents when to ask the IDE, when to verify in the terminal, and when to stop for approval.

## What It Improves

- Agents resolve the open PhpStorm project when the task needs IDE context.
- Runtime-sensitive work accounts for project runtimes, package managers, and interpreter differences.
- Search combines IDE-aware context with terminal fallback.
- Code review uses relevant PhpStorm inspections when available.
- Code symbol renames use semantic refactoring instead of text replacement when supported.
- Tests and scripts can follow the project runtime when the IDE defines one.
- JetBrains HTTP Client `.http` and `.rest` request files get request run-point discovery, response capture, download, environment selection, and safety guidance.
- High-risk work stays approval-gated and scoped.
- Verification matches the task and the repository's requirements.

## Best Fit

Use this skill when a project is open in PhpStorm and the IDE knows things an external agent may not know.

It is especially useful for:

- Laravel, Symfony, WordPress, Magento, Composer libraries, CLI tools, and custom apps.
- JavaScript, TypeScript, frontend, documentation, and tooling projects opened in PhpStorm.
- Mature or proprietary codebases with project-specific architecture.
- Projects with remote interpreters, Docker, WSL, SSH, Xdebug, or generated code.
- Teams that combine IDE diagnostics with project verification commands.

## Example Requests

```text
Use the PhpStorm MCP skill to inspect this project, fix only low-risk issues, and verify the result with IDE diagnostics before tests.
```

```text
Use the PhpStorm MCP skill to rename this service method semantically and check every implementation and call site.
```

```text
Use the PhpStorm MCP skill to compare the PhpStorm interpreter, Composer runtime, and test command before changing code.
```

```text
Use the PhpStorm MCP skill in this TypeScript project to inspect warnings, use IDE search, and validate with the project test command.
```

```text
Use the PhpStorm MCP skill to decide whether this task needs IDE inspections, semantic refactoring, or terminal commands.
```

## How It Works

The installed skill contains `phpstorm-mcp/SKILL.md` and its `references/` directory. The repository keeps the canonical source in `skills/phpstorm-mcp/`.

- `SKILL.md` tells the agent when to use PhpStorm MCP and how to route work.
- `references/` contains task-specific guidance for search, inspections, quick fixes, refactoring, execution, HTTP Client, Composer, databases, and IDE actions.

PhpStorm MCP capabilities vary by IDE version, enabled plugins, client, and project type. The skill uses live project state when the task depends on it and validates changes with the applicable checks.

## Package Boundary

Release packages contain only runtime skill files and plugin manifests.

They exclude intake material, raw research, local paths, private credentials, disposable fixtures, repository documentation, workflows, temporary output, and distribution folders.

## Maintainer

TechSpokes maintains this skill.

Website: [www.techspokes.com](https://www.techspokes.com)
