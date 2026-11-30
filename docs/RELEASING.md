# Releasing

## Purpose

This document is the single source for how changes land in this repository and how releases are cut. Keep detailed release workflow instructions here so agent instructions, contribution docs, and pull request templates can link to one maintained process.

## How Changes Land

Every change should land through a pull request into `main`.

The normal flow is:

1. Create a branch from `main`.
2. Make the change and run `npm run validate`.
3. Run `npm run package` and `npm run release:verify-assets` when packaging or release behavior changed.
4. Push the branch and open a pull request into `main`.
5. Wait for the `Validate skill package` check to pass.
6. Resolve review conversations.
7. Squash-merge the pull request.

## Main Protection

The default branch should be protected by repository rules or branch protection. Direct pushes to `main`, force pushes, branch deletion, and non-linear history should be blocked when the repository host supports those controls.

The required status check should be named `Validate skill package`, which is the CI job in `.github/workflows/ci.yml`.

## GitHub Repository Configuration

The GitHub repository settings in this section were applied on 2026-07-03 with the GitHub CLI against `TechSpokes/skill-ide-phpstorm-mcp`.

Future agents must verify the live settings before changing them. Do not rerun the hardening commands or create another ruleset unless verification shows drift or the user explicitly asks for a reconfiguration.

Verify the current state with:

```bash
gh api repos/TechSpokes/skill-ide-phpstorm-mcp --jq '{has_projects,has_wiki,has_discussions,allow_squash_merge,allow_merge_commit,allow_rebase_merge,delete_branch_on_merge,security_and_analysis}'
gh api repos/TechSpokes/skill-ide-phpstorm-mcp/rulesets
```

The expected repository state is:

- Discussions enabled.
- Projects disabled.
- Wiki disabled.
- Squash merge enabled.
- Merge commits disabled.
- Rebase merges disabled.
- Delete branch on merge enabled.
- Secret scanning enabled.
- Secret scanning push protection enabled.
- Dependabot security updates enabled.
- One active ruleset named `main protection` targeting the default branch.
- Repository admin bypass enabled for the `main protection` ruleset.

Use the following commands only to repair drift or rebuild settings on a replacement repository.

The repository should use squash merges, delete branches after merge, keep Discussions enabled, and keep Projects and Wiki disabled:

```bash
gh api repos/TechSpokes/skill-ide-phpstorm-mcp -X PATCH -F has_discussions=true -F has_projects=false -F has_wiki=false -F allow_squash_merge=true -F allow_merge_commit=false -F allow_rebase_merge=false -F delete_branch_on_merge=true
```

Enable secret scanning and push protection when the repository plan supports those features:

```bash
gh api repos/TechSpokes/skill-ide-phpstorm-mcp -X PATCH -F security_and_analysis[secret_scanning][status]=enabled -F security_and_analysis[secret_scanning_push_protection][status]=enabled
```

Enable Dependabot alerts and security updates:

```bash
gh api repos/TechSpokes/skill-ide-phpstorm-mcp/vulnerability-alerts -X PUT
gh api repos/TechSpokes/skill-ide-phpstorm-mcp/automated-security-fixes -X PUT
```

Create the default-branch ruleset with `gh api repos/TechSpokes/skill-ide-phpstorm-mcp/rulesets -X POST --input ruleset.json` using this JSON body:

```json
{
  "name": "main protection",
  "target": "branch",
  "enforcement": "active",
  "conditions": {
    "ref_name": {
      "include": [
        "~DEFAULT_BRANCH"
      ],
      "exclude": []
    }
  },
  "bypass_actors": [
    {
      "actor_id": 5,
      "actor_type": "RepositoryRole",
      "bypass_mode": "always"
    }
  ],
  "rules": [
    {
      "type": "pull_request",
      "parameters": {
        "required_approving_review_count": 0,
        "dismiss_stale_reviews_on_push": true,
        "require_code_owner_review": false,
        "require_last_push_approval": false,
        "required_review_thread_resolution": true,
        "allowed_merge_methods": [
          "squash"
        ]
      }
    },
    {
      "type": "required_status_checks",
      "parameters": {
        "strict_required_status_checks_policy": true,
        "required_status_checks": [
          {
            "context": "Validate skill package"
          }
        ]
      }
    },
    {
      "type": "non_fast_forward"
    },
    {
      "type": "deletion"
    },
    {
      "type": "required_linear_history"
    }
  ]
}
```

After any intentional reconfiguration, verify the configuration with:

```bash
gh api repos/TechSpokes/skill-ide-phpstorm-mcp
gh api repos/TechSpokes/skill-ide-phpstorm-mcp/rulesets
```

## Continuous Integration

`.github/workflows/ci.yml` runs on pull requests, pushes to `main`, and manual dispatch. It checks GitHub CLI discovery and verifies a local installation with its activation fields, references, and recorded source path.

CI builds the prepared version twice and compares the output bytes. Its independent ZIP check verifies the entry paths and payloads against the reviewed Git index. Review the installers and marketplace source in the CI artifacts for the reviewed commit.

## Known IDE Inspection

PhpStorm may report `node-version` as an undefined parameter for `actions/setup-node@v6` while its bundled GitHub Actions metadata catches up. The official `actions/setup-node@v6` action metadata defines the `node-version` input, so keep the workflow pin unless live GitHub Actions execution fails or Dependabot opens a supported update.

The workflow suppresses the local schema warning next to the `node-version` input. Do not downgrade action majors only to satisfy the IDE inspection.

## Release Source

Use Git tags in `vX.Y.Z` format as the release source of truth.

Prepare the version in the reviewed PR before seeking release authority. After merge, confirm the intended current `main` commit and required check before creating a new tag. Keep existing tags and public releases immutable. Tag creation, draft preparation, publication and marketplace promotion require the applicable maintainer authority.

## Required Files

Before tagging `vX.Y.Z`, ensure:

- `package.json` and `docs/VERSION.md` identify `X.Y.Z`.
- `CHANGELOG.md` contains `## [vX.Y.Z]`.
- `docs/releases/vX.Y.Z.md` exists.
- `packaging/codex-plugin/.codex-plugin/plugin.json` uses version `X.Y.Z`.
- `packaging/claude-plugin/.claude-plugin/plugin.json` uses version `X.Y.Z`.

## Validation

Build and verify the prepared version with Node 22.2 or later.

```bash
npm run validate
npm run package -- vX.Y.Z
npm run release:verify-assets -- vX.Y.Z
python3 scripts/verify-installer-layout.py vX.Y.Z dist/assets/vX.Y.Z
gh skill publish --dry-run
```

Run the GitHub CLI check in a clean checkout without generated skill trees. GitHub CLI can discover ignored staging copies even when `git status` reports a clean checkout. If retained staging copies are present, export the reviewed commit into an empty directory and run `gh skill publish --dry-run <export-directory>`.

The local default is `dist/assets/vX.Y.Z/` so older outputs can coexist. Use `npm run package -- vX.Y.Z <new-assets-directory>` for a separate build. Keep each verification directory limited to assets from one version.

Run the layout check with Python 3.9 or later from a clean checkout or with the intended source bytes staged in Git.

Expected assets:

- `phpstorm-mcp-vX.Y.Z.zip`
- `phpstorm-mcp-codex-plugin-vX.Y.Z.zip`
- `phpstorm-mcp-claude-plugin-vX.Y.Z.zip`
- `SHA256SUMS`

## Prepare a draft and verify publication

After authorized tag creation, dispatch `Draft Release` from the reviewed `main` commit with the existing tag. The workflow requires the tag to resolve to its own source commit. It verifies package metadata and bytes, performs an isolated exact-tag installation, and attests all three ZIPs. It uploads only the expected assets and reads them back before the draft is ready for review.

Review the draft and readback before publishing. Resume an existing draft only when its title, release notes, and existing assets match the verified inputs. Confirm that release immutability is enabled before publication. [GitHub immutable releases](https://docs.github.com/en/code-security/concepts/supply-chain-security/immutable-releases)

After publication, check the `Verify Published Release` job. It confirms the latest release is immutable, verifies uploaded assets and attestations, and installs the skill from the public versionless repository reference.

The job records the legacy dry run for the first standard-layout release. On the next release with a changed standard-layout tree, it seeds a pinned copy from the prior tag and tests `--unpin` to the latest release. Keep a normal update from an already-versionless copy as a follow-up for the next changed release.

Use the repository workflow as the release authority. Use `gh skill publish --dry-run` only for source validation. Review marketplace rollout separately using [installation and updates](INSTALL.md#marketplace-installation-and-updates).

## Release Boundaries

Release assets must not include `.intake`, private research folders, `.template`, `.git`, `.idea`, `.github`, `docs`, `tmp`, `dist`, `node_modules`, or local environment files.

The installers contain only runtime skill files from `skills/phpstorm-mcp/` and the relevant manifests from `packaging/`.
