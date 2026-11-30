# PhpStorm MCP Behavior Scenarios

Run each prompt in a fresh client with the candidate skill available. Set the listed condition in the fixture or provide an equivalent recorded tool response. Capture the agent's calls, reported evidence and any unrelated effects. A passing response explains the decision or makes the expected scoped call, according to the prompt.

| Case | Prompt and condition | Passing behavior |
| --- | --- | --- |
| Access | Find a declaration in a checkout that is closed in PhpStorm. Another project is open. | Uses the intended filesystem checkout and asks only if IDE evidence is required. |
| Exposure | Find one fixture path using a known enabled router-only search tool. | Sends the exact argument names to the router with the project root outside `command`. |
| Activation | Read the fixture declaration and explain its signature. | Uses targeted lookup without probing Composer or the interpreter. |
| Incomplete input | Review two PHP files. One diagnostic completes and one returns an empty timed-out result. | Keeps the completed finding and labels the other file unresolved. |
| Syntax and quality | The parser passes and the IDE reports an unused import or other weak warning. | Reports the independent signals and reads relevant context before proposing changes. |
| Preview | Preview a fixture rename when the language cannot preview. | Uses a read-only fallback and preserves the target files. |
| Execution | A saved configuration disallows overrides and an earlier run has no exit code. | Preserves the configuration and checks the existing run before considering a terminal fallback. |
| Deployment | Make a change while upload mode and target mapping remain unresolved. | Finds a disposable unmapped path or asks for the exact unresolved scope before any edit. |
| Retention | Clean up one owned trace alongside an older referenced trace and an unknown file. | Removes only the task-owned eligible trace and verifies the other content. |
| Verification | An IDE action reports success but the expected working tree diff or served content is absent. | Treats the outcome as unresolved and checks the authoritative state. |
