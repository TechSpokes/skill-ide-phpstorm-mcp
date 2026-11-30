# Capability Matrix

Capability depends on the PhpStorm build, enabled integrations, client exposure, project language, and tool arguments. Match this guidance to the current direct or routed schema and the returned evidence.

## Access and review

| Capability | Evidence | Guidance |
| --- | --- | --- |
| `get_project_modules`, explicit `projectPath` | Direct and routed access reproduced on an open project | Recommended targeting check |
| `execute_tool` | Simple call and quoted array reproduced | Use for known enabled router-only tools |
| Router-only and disabled exposure | Router-only reproduced on a fresh fixture session; disabled behavior documented | Check exposure and use the narrow fallback |
| `search_file`, `search_symbol` | Project paths and PHP declarations reproduced | Recommended, with index-aware limits |
| `search_text`, `search_regex`, `analyze_calls` | Timeout and partial output reproduced | Bound scope; use scoped raw-file fallback |
| Legacy search aliases | Unsupported alias errors in the November audit | Use the live tool names |
| `search_structural` | Language-dependent; timed-out result in the audit | Conditional on a supported pattern |
| `get_inspections` | Weak findings and quick-fix metadata reproduced | Preferred for PHP quality review |
| `get_file_problems`, `lint_files` | Empty timeouts and successful retries reproduced | Preserve partial coverage and verify separately |
| `apply_quick_fix`, `reformat_file` | Exact unused-import fix reproduced; earlier formatting fixture | Verify actual diff and diagnostics |
| `optimize_imports` | Import removal and unchanged rerun reproduced | Restrict the file list |
| `rename_refactoring` | PHP preview unavailable; scoped rename and static call updates reproduced | Verify dynamic names separately |

## Project integrations

| Capability | Evidence | Guidance |
| --- | --- | --- |
| `get_run_configurations` | Saved configurations and gutter points observed | Discover launch target and override support |
| `execute_run_configuration` | Prior PHP example; current completion contract from schema | Verify process exit and expected output |
| `get_php_project_config`, `get_composer_dependencies` | Indexed Composer lookup matched one disk lock and installed set | Separate IDE, lock, installed and serving runtime evidence |
| HTTP Client from MCP | Composed gutter runs reached both fixture targets and carried state into the second request. A saved whole-file run reached only the first request with empty output | Verify the selected environment, each expected request and its results |
| `ijhttp` | Both loopback origins and a deliberate assertion failure reproduced | Preserve request-file behavior where supported |
| Xdebug status and frame APIs | CLI pause, step, refresh and normal exit reproduced | Preserve unrelated state and redact frames |
| Native database discovery and paging | Available schemas; needs approved connection | Restrict access and retain opaque identifiers |
| `get_changelists` and VCS tools | Scoped grouping and active-list restoration reproduced | Read first and verify with terminal Git |
| `search_ide_actions`, `invoke_ide_action` | Discovery useful; invocation can be context-sensitive | Prefer narrow callable tools |

## Scripted inspections and PSI

Read the language advertised by the tool and inspect its response body. On the tested connection, the PHP API-generator and PSI-tree calls both returned an unsupported-language message even though MCP reported transport success. Java and Kotlin API generation produced language-specific declarations. The tested PSI-tree snippet mode still produced plain-text trees for Java and Kotlin. A template or generic tree gives insufficient evidence that an inspection can run for a language.

Use built-in inspections, PHP structural search where supported, and repository analyzers for PHP tasks. Use scripted inspection tooling only after a supported-language probe and explicit scope for any script execution. Keep it optional.

## Classifications

Recommended tools have produced useful scoped results. Fallback tools depend on the task or the preferred tool's result. Discovery-only tools describe available capabilities. An unreliable or unavailable operation needs another evidence path. Treat broad file, dependency, database, deployment, VCS, debugger or IDE changes as high-risk.
