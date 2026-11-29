# Maintenance Capability Sweep

Use this procedure to update [the runtime skill](../skills/phpstorm-mcp/SKILL.md) and [capability matrix](../skills/phpstorm-mcp/references/capability-matrix.md) after relevant IDE, client, runtime, or integration changes. Keep evidence in this maintainer area, outside installed archives.

## Run representative checks

Use the smallest applicable part of the [synthetic fixtures](../tests/README.md). Record the IDE build, MCP client and exposure scope, project and language kind, relevant argument names, and outcome fields. Mark claims as reproduced, documented, or schema-only. Keep runtime identity and transport status distinct from observed operation results.

1. Check explicit and omitted project roots using a read-only tool.
2. Compare a direct call with the same routed call before testing isolated exposure states.
3. Verify useful and deliberately incomplete diagnostic results and independent syntax lint.
4. Locate a PHP declaration and check a bounded call hierarchy or a source fallback.
5. Check saved or gutter-backed execution only where the project runtime is relevant.
6. Preserve pre-existing files, settings, destinations and artifacts during any authorized fixture mutation.

Use two designated loopback origins for HTTP environments. Verify a passing sequence, a deliberate assertion failure, and independent request or response evidence. Use a restricted disposable connection for database metadata and paging. Keep discovery of optional integrations separate from promoting them for normal use.

Obtain approval before broad cleanup, dependency changes, database writes or setup, deployment, custom inspection execution, or changes to shared IDE and debugger state. Limit any approved mutation to its identified disposable scope. Record actual before and after state. Reuse task-owned files and remove eligible output after producers and consumers finish.

## Recorded observations

The read-only baseline used PhpStorm 2026.3.0.1, build PS-263.7307.352, with Codex and the existing exposure settings. The same IDE build served the isolated PHP project through a separate HTTP streaming MCP endpoint. The fixture profile used PHP CLI 8.2.29, Xdebug 3.4.4 and an offline Composer path package.

| Scope | Reproduced | Evidence still needed |
| --- | --- | --- |
| #22 project targeting | In the connected IDE, omission was ambiguous with one disposable fixture and two existing projects open. Explicit read-only module calls succeeded separately for both existing projects. Direct and routed calls resolved the fixture, and a direct call rejected the closed checkout. | Repeat the ambiguity check with two disposable roots for the isolated multi-project acceptance case. |
| #7 and #17 access | Matching direct and routed module result in the fixture. With router-only mode applying to all agents, a fresh client received no direct schema, direct invocation failed, and the routed call still returned the fixture module. The Codex baseline also routed a quoted array search. | Exercise disabled exposure on the same tool through both invocation forms. |
| #6 quality and lint | With the isolated default profile, `PhpUnusedAliasInspection` found an unused import as a weak warning. The same file had zero error-level findings and passed CLI lint. The broken file exited 255 in CLI. | |
| #8 diagnostic coverage | The completed fixture batch omitted a file independently verified clean and returned syntax errors for the broken fixture. The 1 ms batch returned empty with `more: true`. The fixture reproduced empty `errors` with `timedOut: true`. A normal-budget earlier retry found eight findings. An absent path rejected a batch. | `notAnalyzedReason` and per-file batch timeouts are schema and documentation claims unless observed. |
| #9 search | File, text, regex, symbol and quick documentation located the fixture PHP method. Bounded call hierarchy could not resolve it. Scoped `rg` found the declaration, direct static call and dynamic name. Another project's earlier IDE search returned explicit partial metadata. | |
| #10 rename | The PHP preview returned `preview_not_supported` with `applied: false` and preserved all file bytes. The separately authorized rename changed the declaration and static call. The dynamic string required an explicit edit and both fixture calls passed. | |
| #11 imports and fixes | The exact-file optimizer removed the unused alias. The source bytes were identical before and after its `ok` rerun. The neighboring edit was preserved. After restoring the import, the returned `Unused import` quick fix removed it again. | |
| #12 execution | Both saved PHP Script configurations ran through ordinary MCP, printed the two expected markers and returned exit codes 0 and 7. Both reported dynamic overrides disabled. A separate launch by a discovered HTTP gutter point returned exit 0 and the fixture server recorded that request. The standalone PHP scripts exposed no gutter points. The PHP CLI reproduced both exit codes. | Exercise an override or a PHP gutter launch on an appropriate disposable target when the active IDE reports support. |
| #13 Composer | The IDE language level was 8.1 and the detected project CLI was PHP 8.2.29. Filtered lookup returned one package while the disk lock was temporarily absent. Vendor metadata showed `1.2.3`, the manifest declared `^1.0`, and platform PHP was `8.1.0`. A `php -n -r` probe reported `cli`. The loopback fixture response reported PHP 8.2.29 and `cli-server`. | The HTTP evidence applies only to the fixture endpoint that returned its marker. |
| #14 Xdebug | The authorized saved configuration paused on the CLI fixture breakpoint. A bounded frame read and step returned synthetic values. A fresh stack was used after stepping. The session stopped normally with exit 0 and the original disabled user-owned breakpoint was preserved. | Prove web endpoint, runtime and mapping identity for both a pause and a completed request without a pause. Keep latency measurement separate from traced requests. |
| #15 database | PhpStorm reported SSL enabled for a disposable loopback MariaDB 12.3.3 source using Connector/J 3.5.7, with `sslMode=verify-full` and the fixture CA confirmed in the data source. The server was read-only and the fixture account had only a schema-scoped SELECT grant. The schema list stayed empty before and after the successful connection test. Introspection of the known fixture schema returned `Schema phpstorm_mcp_fixture is not found`. A restricted terminal read with CA and IP verification located one table and returned three bounded synthetic IDs. An earlier SQLite read-only cursor also returned two local pages from one query. | Check the effective IDE introspection scope and include the fixture schema if needed. Verify discovery, introspection and paging with the native result-set ID. |
| #16 HTTP | Saved IDE runs reached their bound alpha and beta targets. A saved whole-file control produced one of two expected requests with exit 0 and empty output. Separate launches at the discovered `run` gutter line used each fixture environment's port as an explicit variable override. Both runs exited 0 and the server observed the first request and the carried-forward marker at each selected origin. The beta output showed both named tests start and finish. HTTP Client CLI 2026.3, build 263.7307.353, passed both assertions against both origins and exited 1 on the named negative assertion. | |
| #19 host plugins | The pinned inspection-hook source reads `tool_input.file_path`. Codex documents a patch input with `tool_input.command`. Explicit inspection remains available through the direct or routed MCP connection. | Keep automatic hook behavior conditional on host and revision. |
| #20 changelists | The fixture Git root and original active list held the pre-existing run-file edit. The task grouped only the two requested files and restored the original active list. Terminal diff and the unrelated file hash were preserved. | |
| #21 languages | PHP API and PSI calls returned unsupported-language text despite transport success. Java API generation produced language-specific declarations on the isolated endpoint. Earlier Java and Kotlin PSI snippet responses were plain text trees. | Treat parsing and executing scripts as separate, language-dependent checks. |
| #23 deployment | IDE action discovery found configuration, automatic upload, and upload-to-default actions. Discovery supplied no effective mapping, active upload mode or destination verification. | Verify two isolated IDE mappings and one approved transfer with a destination control. |
| #24 retention | A disposable directory had one owned output, a receipt-referenced trace and an unknown file. Exact removal deleted the owned output. Both control hashes matched. | |

The active schemas describe bounded database paging and run completion. The deployment and HTTP Client behavior depends on the effective project and host settings. [JetBrains MCP server](https://www.jetbrains.com/help/phpstorm/mcp-server.html) · [JetBrains deployment](https://www.jetbrains.com/help/phpstorm/uploading-and-downloading-files.html)

A hand-authored `SINGLE_REQUEST` configuration pointing at `run ./probe.http` was discoverable, and the file had a gutter run point. The saved launch failed with `Cannot find HTTP Request` in the IDE log and the loopback server recorded no requests. The gutter run point and the saved configuration are separate entry points.

## Report and verification

Summarize calls and outcomes with private data removed. Record unsupported tools and incomplete coverage alongside successes. Link new fixture and release evidence to the owning issue while keeping workspace paths, live credentials, raw project snippets, and private data out of the package.

Run `npm run validate` after guide changes and `npm run release:verify-assets` after preparing fresh packages. Review the exact issue acceptance conditions before marking a capability verified.
