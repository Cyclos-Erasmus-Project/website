## 1. Repair the missing release

- [x] 1.1 Create annotated tag `0.11.2` on `ccb2be8` with message "Release 0.11.2", tag date 2026-05-28 (no existing tag moved)
- [x] 1.2 Confirm `uv run scripts/generate_changelog.py --dry-run` reproduces the committed CHANGELOG.md for 0.9.0 to 0.11.2 unchanged

## 2. Release tooling

- [x] 2.1 `generate_changelog.py`: map a change to the earliest tag on or after its date, skipping script-cut tags (`chore(release): X` commit) whose tree lacks the archive; order sections by full tag time; add `--release X.Y.Z` (amended: a same-day-only tie-break misfiles a change archived on the day of a single earlier script-cut tag, and containment on every tag would move the legacy 0.10.2 French entry)
- [x] 2.2 `release.py`: unreleased = archive folders absent from the latest tag's tree
- [x] 2.3 `release.py`: set `package.json` / `package-lock.json` version (`npm version --no-git-tag-version`), regenerate CHANGELOG with `--release`, commit `chore(release): X.Y.Z`, tag it; add `--yes`
- [x] 2.4 Keep `--dry-run` side-effect free; check it before and after archiving
- [x] 2.5 Make `generate_changelog.py --dry-run` print UTF-8 (found in 1.2: it crashes with `UnicodeEncodeError` on a Windows cp1252 console at the first "→")

## 3. Documentation

- [x] 3.1 `openspec/AGENTS.md` release section: tag is authoritative; package.json and CHANGELOG are derived; never hand-edit; new flow and flags
- [x] 3.2 `README.md`: short versioning note pointing to the release workflow

## 4. Verification and release

- [x] 4.1 `openspec validate align-release-versioning --strict` passes
- [x] 4.2 `npm run build` succeeds
- [x] 4.3 Archive the change and check `uv run scripts/release.py --dry-run` then proposes 0.11.3 from this change alone

Release itself (`uv run scripts/release.py --yes`, giving tag `0.11.3` with `package.json` 0.11.3 and CHANGELOG `[0.11.3]`) runs after this change is committed, because the script requires a clean tree; it is verified in the request report.
