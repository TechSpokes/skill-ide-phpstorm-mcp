# Refactoring and Execution

## Preview a precise rename

Use `rename_refactoring` with the project-relative `pathInProject`, case-sensitive `symbolName`, and intended `newName`. Prefer one unique exact `contextSnippet` containing the symbol. Otherwise use current 1-based `line` and `column`. Without either, resolve an unambiguous declaration first.

Start with `preview: true` and set `applyAutomaticRenamers: false` when related IDE renamers are outside scope. If the tool returns candidates, repeat the exact target arguments and include the chosen `targetIndex`. Inspect conflicts and partial-result reasons before continuing. Check the preview against the baseline without writing files. The tested PHP fixture returned `preview_not_supported`. Use read-only declaration and usage discovery when this occurs.

Apply only when authorized and the expected scope is clear. Use `applied` as the IDE's write signal and verify actual changes independently. If `error.kind` is `write_failed` or the diff is unexpected, inspect the hint and reconcile files before retrying. Track file renames, declarations, call sites, dynamic strings, and unrelated changes. Run the project's relevant checks.

## Discover and launch

Call `get_run_configurations` without a file for saved names. Pass the relative `filePath` to discover executable locations with 1-based lines. Launch using either `configurationName` or the `filePath` and `line` pair. Choose a saved configuration when its interpreter, framework integration, or environment matters.

Pass `programArguments`, `workingDirectory`, or `envs` only when the selected configuration advertises `supportsDynamicLaunchOverrides: true`. Leave overrides omitted to keep saved values. Use the terminal when the configuration or file run point cannot support required one-time overrides or exact process control. Avoid changing saved configuration to work around an unsupported override.

For HTTP request files, verify the bound environment, exact request scope, and observable response evidence. [HTTP Client request files](http-client-request-files.md)

## Observe run completion

| Tool evidence | Interpretation |
| --- | --- |
| `exitCode: 0` | The process completed successfully at the exit-code level |
| Nonzero `exitCode` | The process completed with a failure status |
| Successful launch receipt without `exitCode` after `waitForExit: false` | Start observed, completion pending |
| Successful launch receipt without `exitCode` after waiting | Completion unobserved within the tool's wait |
| Launch error or missing receipt | Launch state unknown unless the tool explicitly confirms failure to start |

A timed wait can return while the process continues. `waitForExit: false` ignores `timeout`. Preserve the returned `sessionId` and any authorized `fullOutputPath`. The output file may still grow while the run is alive.

Use available IDE evidence to resolve an unknown launch before retrying through the IDE or terminal. Choose an owned terminal process when deterministic waiting is required. Verify expected output and the exit status.
