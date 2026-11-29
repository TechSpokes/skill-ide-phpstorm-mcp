# Inspections and Quick Fixes

## Choose the diagnostic

For PHP code review, code smells, and refactoring opportunities, use `get_inspections` with `minSeverity: "WEAK_WARNING"` when available. An `ERROR` review can omit useful weak warnings. Read the reported lines and surrounding code before deciding on a deliberate refactor, a scoped fix, or leaving the code as written.

Check the active inspection profile, project language floor, and index scope when they matter. Generated or indexed copies can cause duplicate declarations to appear. Accept project-approved styles and run the repository's required checks on changed code.

For parser syntax, run `php -l <file>` with the relevant PHP CLI or the repository's lint command. Syntax and IDE quality-review signals are independent. Use project tests or static analysis when behavior or contracts can change.

## Keep track of inspection coverage

| Tool | Selection | Evidence |
| --- | --- | --- |
| `get_inspections` | `minSeverity` values `INFORMATION`, `WEAK_WARNING`, `WARNING`, `ERROR` | `problems`, quick fixes, possible `timedOut` |
| `get_file_problems` | `errorsOnly: false` includes warnings | `errors`, possible `timedOut` |
| `lint_files` | `min_severity: "warning"`, `"strong_warning"` or `"error"` | `items`, per-file problems and coverage markers |

Use `lint_files` for a bounded set of project-relative files. The live `warning` setting includes weak warnings. `strong_warning` excludes them. This tool runs IDE inspections. Use the repository's verification commands for parser and behavior checks.

Preserve findings from completed items or partial results. `more: true`, `timedOut: true`, and `notAnalyzedReason` leave some coverage unresolved. An omitted batch row can have no finding at the requested threshold or can have been skipped. Check each requested file when exact coverage matters. A missing path can fail the entire request.

Retry affected files with a smaller batch, a longer timeout, or a supported per-file diagnostic. An empty single-file result with `timedOut: true` leaves the file unresolved even when transport succeeded. Report any remaining gap and give native lint results separately. Use the project's normal test or static analysis command for PHP verification.

## Apply reviewable changes

For one diagnostic, use its current location and the exact quick-fix name returned by `get_inspections`. Read the fix's scope and refresh coordinates after any write. Reinspect and check the diff before applying another fix. A family label alone can identify several fixes.

Use `optimize_imports` on the authorized file when removing or ordering existing imports. For missing imports, confirm the intended declaration and use a scoped inspection fix or deliberate edit. Verify the actual diff even when the tool truncates its response. After optimization, check neighboring files and rerun only if a second pass serves verification.

Use `reformat_file` only for intended files and the project's configured style. Require explicit authorization and disposable scope for broad cleanup. Generic cleanup actions can report status without changing files. Verify the actual diff and relevant diagnostics after any edit.
