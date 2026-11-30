# Xdebug Sessions and Artifacts

## Select an authorized session

Use static inspection or a targeted test when it can answer the question. Confirm the project interpreter and Xdebug availability before launching a debugger. Use a disposable local script or an already approved configuration. Remote attach, PHP web listening, and path mappings depend on the project's established setup and user authorization.

Read `xdebug_get_debugger_status` and list breakpoints before any approved debugger change. Identify the session and breakpoint ownership from the returned IDs and scoped files. Use the exact `sessionId` when several sessions are present. Preserve an unrelated session even if it is displayed as active.

| Observed state | Next action |
| --- | --- |
| No matching session | Discover a launch or project-supported run target if debugging is needed |
| Running | Check the expected breakpoint and wait for a relevant pause or completion |
| Paused | Read the current stack and inspect only the needed frame or value |
| Stopped | Read retained output and exit evidence when available |
| Failed to start | Inspect launch details and fall back to the project-supported debug path |

## Launch, inspect, and finish

Use `xdebug_start_debugger_session` with a saved configuration or eligible run point when the active schema supports it. Gate one-time launch overrides on the selected configuration's `supportsDynamicLaunchOverrides: true`. If MCP cannot launch or attach for the required target, use the approved IDE or project CLI setup. [Run configurations](refactoring-and-execution.md)

After reaching an authorized breakpoint, use `xdebug_get_threads` and a small `xdebug_get_stack` page. Prefer `xdebug_get_value_by_path` for a known value. Even shallow frame reads and step responses can include previews of PHP superglobals and inherited environment variables. Extract only the needed value and keep raw frames out of reusable evidence. After each step, resume, run-to-line operation, or changed pause position, refresh the session state and frame indices.

Treat expression evaluation as code execution that can invoke methods or mutate state. Require explicit scope for it and for variable writes, breakpoint changes outside the task, global muting, or changes to the IDE's debug settings. Stop only the session the task owns when teardown is needed. Verify final state, preserve unrelated sessions and breakpoints, and record the observed outcome.

## Diagnose a web request

Confirm the approved endpoint and the PHP version and SAPI serving that exact request. Verify the server definition, path mappings when needed, and a controlled marker or hash for the file or revision that runs. A configured CLI interpreter and the current checkout provide separate evidence.

Record the HTTP response, the observed debugger connection, and the breakpoint hit separately. If the response finishes without a pause, check the trigger, intended listener, server or path mapping, and executed revision before repeating the request. Restore only the listener and session changes the task owns. Preserve existing breakpoints.

Use traces to understand the call path. For latency comparisons, run matching unpaused requests with Xdebug off and keep endpoint, version, input, and capture conditions consistent.

## Retain traces and logs

Place new artifacts in a task-owned directory when the runtime permits it. Record each artifact's producer, exact path, consuming check, and retention decision. Before deletion, check references such as issue receipts, manifests, benchmark baselines, and active investigations. Keep unknown ownership and referenced files, regardless of age or size.

After the producer and consumers finish, remove only exact task-owned outputs that are no longer required and whose deletion is authorized. Verify that eligible files disappeared and retained files still exist with their expected content. Record what was retained or deferred and where the sanitized evidence lives.
