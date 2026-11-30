# Composer Runtime

Use this reference when Composer, autoloading, scripts, or PHP runtime consistency matters.

## Identify the Composer root and evidence

Use `get_composer_dependencies` with a narrow `nameFilter` such as `phpunit/phpunit` for quick read-only lookup. It reads indexed `composer.lock` data even when its description calls the packages installed. It can combine several Composer roots. Resolve the intended root and check the corresponding source on disk before deciding that a package is installed, current, missing, or available to a particular entry point.

| Source | What it establishes |
| --- | --- |
| Intended root's `composer.json` | Declared `require` and `require-dev` constraints |
| That root's `composer.lock` | Resolved versions, including relevant `packages-dev` entries |
| That root's installed metadata or `composer show <package>` | Packages actually installed for that runtime path |
| PhpStorm's indexed lock result | IDE view at the time of the query |

If indexed results are absent, stale, or mixed across roots, inspect the files directly and use `composer show --locked <package>` when CLI output is useful. Querying dependencies needs no Composer install or update.

## Runtime Mismatch

Do not assume global Composer uses the same PHP runtime as PhpStorm.

Intake testing found PhpStorm using PHP `8.2.29` while global Composer used PHP `8.1.26`. Composer validation worked, but a Composer script failed until the script was run through the project PHP interpreter.

## Match the runtime to the task

Check only the factors that influence the task. PhpStorm's language level affects analysis. Its configured interpreter runs selected IDE configurations. The terminal `php` and Composer executable can resolve to different PHP installations. Composer's `config.platform` can constrain dependency resolution independently of what PHP is running.

Use `get_php_project_config` for the IDE snapshot. The display name identifies an interpreter configuration. Use detected runtime fields for version and extension evidence. Check Composer and PHP CLI versions in the intended environment when the command depends on them. For served behavior, verify the version, relevant extensions, and `PHP_SAPI` through an authorized application request. A matching CLI version does not establish the PHP environment serving that request.

## Command Routing

Use terminal Composer commands for deterministic output, exit codes, and logs.

Use project PHP directly or `execute_run_configuration(filePath, line)` when the script must run under PhpStorm's configured interpreter.

Treat Composer IDE actions as integration points that may be useful for a human in the IDE, but do not rely on them for machine-readable output unless current testing proves they return it.

## High-Risk Composer Actions

Classify Composer install, update, self-update, cache clearing, and dependency changes as high-risk.

Use them only with user approval, a clear target directory, before and after evidence, and verification through Composer output plus project tests.
