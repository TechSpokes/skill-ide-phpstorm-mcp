"""Verify the published installer layouts independently of the ZIP builder."""

import argparse
import re
import subprocess
from pathlib import Path
from stat import S_IFMT, S_IFREG
from zipfile import BadZipFile, ZipFile


REPOSITORY = Path(__file__).resolve().parents[1]
SKILL_ROOT = "skills/phpstorm-mcp/"


def read_index_file(path):
    return subprocess.check_output(["git", "show", f":{path}"], cwd=REPOSITORY)


def verify_archive(archive_path, expected):
    with ZipFile(archive_path) as archive:
        entries = archive.infolist()
        names = {entry.filename for entry in entries}
        if len(entries) != len(expected) or names != expected.keys():
            missing = sorted(expected.keys() - names)
            extra = sorted(names - expected.keys())
            raise ValueError(f"Unexpected installer entries (missing {missing}, extra {extra}, count {len(entries)})")

        for entry in entries:
            payload = expected[entry.filename]
            file_type = S_IFMT(entry.external_attr >> 16)
            if entry.orig_filename != entry.filename or file_type not in (0, S_IFREG) or entry.external_attr & 0x10:
                raise ValueError(f"Expected a regular file at {entry.filename}")
            if entry.file_size != len(payload):
                raise ValueError(f"Unexpected size for {entry.filename}")
            if archive.read(entry) != payload:
                raise ValueError(f"Entry differs from Git source: {entry.filename}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("tag")
    parser.add_argument("directory", type=Path)
    args = parser.parse_args()
    if not re.fullmatch(r"v[0-9]+\.[0-9]+\.[0-9]+", args.tag):
        parser.error("tag must have the form vX.Y.Z")

    tracked = subprocess.check_output(
        ["git", "ls-files", "-z", "--", SKILL_ROOT], cwd=REPOSITORY
    ).decode("utf-8").split("\0")
    runtime = {p.removeprefix(SKILL_ROOT): read_index_file(p) for p in tracked if p}
    if "SKILL.md" not in runtime:
        parser.error(f"source index lacks {SKILL_ROOT}SKILL.md")

    # These paths describe the released format without importing the packager.
    layouts = (
        ("phpstorm-mcp", "phpstorm-mcp", None),
        ("phpstorm-mcp-codex-plugin", "phpstorm-mcp-codex-plugin/skills/phpstorm-mcp", ".codex-plugin/plugin.json"),
        ("phpstorm-mcp-claude-plugin", "phpstorm-mcp-claude-plugin/skills/phpstorm-mcp", ".claude-plugin/plugin.json"),
    )
    for wrapper, prefix, manifest in layouts:
        expected = {f"{prefix}/{name}": data for name, data in runtime.items()}
        if manifest:
            manifest_source = wrapper.removeprefix("phpstorm-mcp-")
            expected[f"{wrapper}/{manifest}"] = read_index_file(f"packaging/{manifest_source}/{manifest}")
        filename = f"{wrapper}-{args.tag}.zip"
        try:
            verify_archive(args.directory / filename, expected)
        except (BadZipFile, OSError, ValueError, RuntimeError) as error:
            parser.exit(1, f"{filename}: {error}\n")
        print(f"Verified installer layout and source bytes for {filename}.")


if __name__ == "__main__":
    main()
