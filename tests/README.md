# Local verification fixtures

The fixtures support the [capability sweep](../docs/MAINTENANCE-CAPABILITY-SWEEP.md) and [behavior scenarios](behavior-scenarios.md). Keep fixture copies and any logs or local settings under an ignored, task-owned directory.

Populate a fresh disposable project from `fixtures/phpstorm-project/` using the files for the selected checks. Include `.run/` for the saved PHP launches and stage the `.http` files when starting the loopback marker process. For the syntax failure control, copy `Invalid.php.fixture` to `Invalid.php` and remove that copy after recording the result. Use a second disposable project when testing ambiguous project targeting. Configure only an isolated IDE profile for exposure settings, local database, debugger or deployment controls.

Run the CLI controls with a suitable PHP installation.

```bash
php -n -l Probe.php
php -n -l Invalid.php
php -n run.php
php -n run.php fail
```

The deliberate negative cases return nonzero codes. For Composer, use the local path package with repositories disabled for Packagist. Seed lock and vendor files in the disposable copy using `COMPOSER_DISABLE_NETWORK=1 composer update --no-plugins --no-scripts --no-interaction --no-audit`. Preserve a distinct lock-only copy if testing unavailable installed metadata.

For normal IDE execution, discover the two provided PHP Script configurations in the open fixture. Run one configuration at a time by name and wait for completion. Each run must print `fixture-direct` and `fixture-string`. The two configured scripts must return exit codes `0` and `7` respectively. Honor the returned `supportsDynamicLaunchOverrides` flag. Check `probe.http` separately for file run points.

Start `node tests/fixtures/http-markers.mjs <output-directory>` to create two fixture environments with explicit loopback origins and expected marker values. For the CLI commands below, use the fixture directory as the output directory and run the commands from there. Keep separate reports for the independent controls.

```bash
ijhttp --env-file http-client.env.json --env alpha probe.http --report=report-alpha
ijhttp --env-file http-client.env.json --env beta probe.http --report=report-beta
ijhttp --env-file http-client.env.json --env beta probe-fail.http --report=report-negative
```

The failure control must report the named assertion failure. Stop the marker process and retain redacted outcomes or hashes. Remove the task-owned HTTP request and environment copies when their local endpoints are no longer running.

For a separate IDE composition check, start a fresh marker process with an ignored output directory outside the request files' lookup path. Create one wrapper beside `probe-gutter-batch.http` for each origin. Replace `PORT` with that origin's verified loopback port.

```http
run ./probe-gutter-batch.http (@mcpFixturePort=PORT)
```

Discover the wrapper's gutter line with `get_run_configurations(filePath)` and launch that line. For each run the server must observe `previous=mcp-gutter-first` followed by `previous=alpha` or `previous=beta` on the selected origin. Inspect the assertion report separately. Stop the marker process and remove the wrappers and task-owned environment file after collecting the evidence.
