# Tool Selection

## Resolve the IDE root

Use the checkout that owns the task. A file path under a project and a project root are separate inputs. Provide the root as `projectPath` and file paths relative to it unless the live tool describes another form.

Call a small read-only tool such as `get_project_modules` when target identity is uncertain. A response that says the path does not correspond to an open project or the target is ambiguous usually lists open roots. Match the exact intended root, then retry once. Use the filesystem for ordinary reads when it is closed. If the task needs indexing or IDE configuration, identify the exact checkout to open or ask which plausible root to use.

## Connect a command-line client

Use the connection settings copied from the running IDE for SSE, HTTP Stream, or stdio. The bundled stdio runner forwards to PhpStorm's local MCP server. Requests through each transport still resolve against the projects open in that IDE. [JetBrains MCP client setup](https://www.jetbrains.com/help/phpstorm/mcp-server.html#manual-client-setup)

The PhpStorm command-line launcher can open a directory in an approved IDE session. After opening it, verify the exact root with a read-only call. [JetBrains command-line launcher](https://www.jetbrains.com/help/phpstorm/opening-files-from-command-line.html)

## Choose direct, routed, or local access

Use the direct schema when listed. For a known tool that is enabled but router-only, send the last verified tool name and parameter spelling to `execute_tool`. Supply `projectPath` as an outer argument. Both examples were exercised in the same PhpStorm and Codex connection on an open project.

```json
{"projectPath":"<open-project-root>","command":"get_project_modules"}
```

```json
{"projectPath":"<open-project-root>","command":"search_file --q \"uninstall.php\" --limit 3 --paths '[\"uninstall.php\"]'"}
```

Inspect the returned content and its status markers. A routed response can contain JSON as text even when the direct response also exposes structured fields. A generic `--help` request was interpreted as a tool name in the tested build.

In PhpStorm, check Settings > AI > MCP Server > Exposed Tools for `Enabled`, `Router-only`, and which clients the router-only setting covers. Refresh the client connection or use a fresh session if its tool list is stale. A disabled tool needs explicit authorization to change the relevant setting. When a tool is disabled, unsupported, or still unavailable, use the narrow fallback for the task. [JetBrains MCP Server documentation](https://www.jetbrains.com/help/phpstorm/mcp-server.html#supported-tools)

In the tested build, a second project window adds an open root you can select with `projectPath`. The same IDE instance uses the same exposure settings for that client. Use a disposable IDE profile to test exposure changes in isolation.

## Route the actual task

| Need | IDE path | Local or lower-risk fallback |
| --- | --- | --- |
| PHP interpreter and language level | `get_php_project_config` | Repository settings and relevant PHP CLI evidence |
| Composer lookup | `get_composer_dependencies` | Manifest, lock and installed metadata |
| File, text or regex search | `search_file`, `search_text`, `search_regex` | `rg --files`, `rg`, direct file reads |
| Symbol or call lookup | `search_symbol`, `get_symbol_info`, `analyze_calls` | Scoped source reads and static call-site search |
| Code review | `get_inspections` with `minSeverity: "WEAK_WARNING"` | Project static analyzer or manual source review |
| Batch diagnostics | `lint_files` | Smaller IDE reads and project verification commands |
| Syntax only | | `php -l` or the repository's syntax check |
| Focused edit | `apply_quick_fix`, `optimize_imports`, `rename_refactoring`, `reformat_file` | Deliberate file edit with verified scope and diff |
| Configured execution | `get_run_configurations`, `execute_run_configuration` | Terminal with explicit runtime and process ownership |
| HTTP request files | Saved request or verified gutter run point | `ijhttp` where supported, or one scoped shell request |
| Unknown IDE capability | `search_ide_actions` | IDE UI or official docs |

Use [the capability matrix](capability-matrix.md) to distinguish schema support, observed results, and remaining limits. Use `invoke_ide_action` only after verifying action context and effect in the authorized scope.
