# PhpStorm MCP v2 implementation plan

[Tracker #25](https://github.com/TechSpokes/skill-ide-phpstorm-mcp/issues/25) coordinates one implementation PR for #5 through #24. Each issue defines its own acceptance criteria. The unrelated Dependabot PR #4 follows its existing review path.

## Implementation order

| Work | Issues | Evidence required |
| --- | --- | --- |
| Runtime layout and release delivery | #5 | Single standard source, three compatible reproducible archives, install transition, release gates |
| Project targeting and tool exposure | #22, #7, #17 | Explicit roots, direct and routed calls, isolated exposure states, conditional fallbacks |
| Diagnostics and search | #6, #8, #9 | Severity controls, complete and partial results, indexed lookup and native syntax lint |
| Scoped edits and execution | #10, #11, #12, #13, #20 | Disposable before and after diffs, launch lifecycle, runtime identity, changelist controls |
| Conditional integrations | #14, #15, #16, #19, #21 | Bounded debugger, database, HTTP Client, plugin and language-specific evidence |
| Deployment and trace retention | #23, #24 | Isolated destinations and preserved evidence |
| Capability evidence | #18 | Build, client, scope, schema, outcomes and known limits |

## Delivery checkpoints

Use the existing checkout and `agent/phpstorm-mcp-v2` branch. Use sanitized fixtures for reproducible evidence and keep maintainer material outside the installed skill directory. Store observations and limits in the [capability sweep](../MAINTENANCE-CAPABILITY-SWEEP.md).

Run local validation and release-candidate gates, then submit the full diff to an independent council. Resolve actionable findings and rerun affected checks before pushing and opening the implementation PR.

Prepare version metadata and the release process in the PR. Record exact-tag, draft asset and public versionless install evidence at the appropriate [release checkpoints](../RELEASING.md). Keep an issue open while any of its acceptance criteria lack evidence.

## Package compatibility evidence

An independent ZIP reader passed CRC checks on all six archives from the public v1.4.0 release and the local v2.0.0 candidate. Each pair used the same wrapper and installed skill entry point. The two plugin pairs also preserved manifest paths and the `phpstorm-mcp` manifest identity, and the Codex pair preserved its declared skills directory. [Public v1.4.0 release](https://github.com/TechSpokes/skill-ide-phpstorm-mcp/releases/tag/v1.4.0)

GitHub CLI 2.92.0 installed the canonical directory from a clean export of the committed v2 source. All ten reference hashes, the skill instructions, and the name, description, and license matched. GitHub CLI reserialized the entry point and added workspace-local provenance. CI repeats the source-install check before a release is tagged. Exact-tag installation and the public update checkpoint use their own GitHub provenance checks. [Installation and migration](../INSTALL.md#install-with-github-cli)
