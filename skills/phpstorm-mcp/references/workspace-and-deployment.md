# Workspace and Deployment

## Observe Git and changelist scope

Resolve the IDE root and use `get_repositories`, `git_status`, or `get_changelists` when IDE-owned state matters. Record repository roots, active changelist, and intended file memberships. Read terminal Git status and diffs for the exact working tree, index, and checkout. Use terminal results for commits and delivery under the repository's rules.

When paths span roots or the IDE result is incomplete, verify the Git root for each intended file before acting. Preserve existing changes and IDE memberships. Use a read-only path when the intended roots or memberships remain unresolved.

When authorized grouping serves the task, move only verified file paths to the intended changelist. Select a different active list only when required and restore the previous active list afterward. Verify list membership, active state, and full Git status and diff. Leave unrelated edits with their original owners and groups.

## Prove deployment isolation before editing

For a deployment-enabled project, inspect the default destination or server group, local-to-destination mappings, exclusions, and effective upload mode before the first edit or save. Check whether automatic upload includes externally changed files. Treat editor, shell, formatter, and Git edits as possible triggers until the active settings and mapping establish their scope.

If isolation remains unresolved, use an unmapped disposable checkout or ask the operator to identify the target or authorize an exact settings change. Leave shared IDE and deployment settings under the operator's control.

## Verify an authorized transfer

Use a stable pre-transfer version, content hash, or served response for the intended target and relevant controls. Select an explicit approved destination and transfer the smallest intended path set. Keep action dispatch, transfer completion, and served output as separate observations.

If MCP action dispatch is unavailable for the exact file, use the file's context menu in PhpStorm's Project tool window and select **Deployment > Upload to** followed by the approved destination when IDE interaction is authorized. Check the File Transfer tool window for the transfer outcome. Before-launch uploads depend on the run configuration and can include every file under the selected roots. [JetBrains upload and download files](https://www.jetbrains.com/help/phpstorm/uploading-and-downloading-files.html)

Verify the intended destination by reading the deployed content or application response. Where another destination could be affected, repeat its control check. If a transfer is incomplete or the served value differs, reconcile the actual destination and transferred files before retrying.
