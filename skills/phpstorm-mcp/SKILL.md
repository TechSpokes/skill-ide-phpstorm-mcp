---
name: phpstorm-mcp
description: Use PhpStorm MCP in an MCP-capable client for IDE-owned project settings, semantic search, inspections, focused edits, run configurations, HTTP Client, Composer, debugging, and database metadata. Choose terminal tools for exact shell output, portable checks, or fallback when the IDE cannot provide the evidence.
license: MIT
---

# PhpStorm MCP

Use the IDE when the task depends on PhpStorm's project model, configuration, indexes, or execution environment. For ordinary file reads, syntax lint, and exact shell commands, use the applicable local tools directly.

## Resolve the project and tool

Supply the intended open IDE root as `projectPath` on direct calls and separately from `command` on routed calls. A checkout on disk can be closed in PhpStorm. On missing or mismatched project errors, compare the returned open-project list with the task checkout. Continue filesystem work in the intended checkout. When IDE evidence is required and no returned root matches, identify the checkout that must be opened or ask only for the unresolved project choice.

Use the direct tool when it is listed. If a known tool is enabled but hidden from the client, use `execute_tool` with the current parameter names. Distinguish target errors from disabled, unsupported, or stale tool exposure. See [tool selection](references/tool-selection.md) for verified calls and fallbacks.

## Choose the evidence the task needs

- For a read-only symbol question, use a targeted IDE lookup when indexing adds value and inspect only the relevant context.
- Before a runtime-sensitive decision, refresh the relevant interpreter, dependencies, or saved run configuration.
- For code review, use `get_inspections` at `WEAK_WARNING` when available and read the surrounding code before acting.
- For syntax-only verification, run `php -l` or the project's lint command using the appropriate PHP CLI.
- For an edit, inspect the actual diff and run the repository's applicable checks.
- Treat incomplete IDE results as unresolved coverage and preserve completed findings when retrying.
- Use terminal or filesystem fallbacks when PhpStorm MCP is unavailable or irrelevant.

## Load focused references

| Task | Reference |
| --- | --- |
| Project targeting, direct tools, and routing | [Tool selection](references/tool-selection.md) |
| Search, symbol lookup, and call hierarchy | [Search and indexing](references/search-and-indexing.md) |
| Quality review, incomplete diagnostics, and focused fixes | [Inspections and quick fixes](references/inspection-and-quick-fixes.md) |
| Preview rename and run-configuration lifecycle | [Refactoring and execution](references/refactoring-and-execution.md) |
| HTTP request files, environments, and CLI fallback | [HTTP Client request files](references/http-client-request-files.md) |
| PHP runtime identity and Composer evidence | [Composer and PHP runtime](references/composer-runtime.md) |
| Xdebug sessions and artifacts | [Xdebug](references/xdebug.md) |
| Approved schema discovery and bounded data reads | [Database and IDE actions](references/database-and-ide-actions.md) |
| Shared Git state and deployment side effects | [Workspace and deployment](references/workspace-and-deployment.md) |
| Tested capability limits | [Capability matrix](references/capability-matrix.md) |

## Scope and safety

Reuse existing approval when the action, target, and effects stay within the authorized scope. Require explicit approval for work that materially exceeds it. Before an approved high-risk action, confirm the disposable target, record the baseline and expected effects, and verify the resulting state.

Treat broad cleanup, dependency installs or updates, database or schema writes, imports and exports, deployment, destructive VCS or IDE actions, shared debugger changes, and protected or externally visible HTTP requests as high-risk. The HTTP Client reference specifies the target, method, environment, and output evidence needed for those requests.

Before editing in a deployment-enabled checkout, check effective upload behavior if an edit could reach another target or invalidate before-and-after evidence. Preserve unrelated edits, changelists, breakpoints, and retained artifacts. Keep credentials, private project material, and sensitive tool output out of reusable records.
