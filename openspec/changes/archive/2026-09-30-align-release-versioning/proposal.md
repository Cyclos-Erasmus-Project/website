# Change: Align package version, git tags and CHANGELOG in one release step

severity: patch
changelog: Align package.json, git tags and CHANGELOG, tag the missing 0.11.2 release, and make the release script keep all three in step

## Why

At `126c747` the project states three different versions: `package.json` says 0.11.0 (and `package-lock.json` 0.0.1), the newest git tag is 0.11.1, and `CHANGELOG.md` has a 0.11.2 entry (Romanian diacritics, 2026-05-28) that was never tagged. A build cannot say which version it is.

Cause, found in `scripts/release.py` and `scripts/generate_changelog.py`:

- The release script creates the tag and regenerates the CHANGELOG but never touches `package.json`, so the package version only moved when someone edited it by hand.
- 0.11.2 was released by hand (CHANGELOG edited, commit message says "v0.11.2") without running the script, so no tag was created.
- Both scripts decide which release a change belongs to by comparing the archive folder's date (`YYYY-MM-DD-...`) with tag dates at day granularity. `release.py` treats any archive dated on or before the latest tag's day as already released, so a second release on the same day finds "no unreleased changes", and the CHANGELOG lumps every same-day change under the first tag of that day. That makes several releases per day impossible and invites further hand edits.

## What Changes

- Add the missing annotated tag `0.11.2` on `ccb2be8` (the commit that shipped the Romanian diacritics fix), dated 2026-05-28 so the CHANGELOG keeps that date; no existing tag is moved or removed
- `scripts/release.py` writes the new version into `package.json` and `package-lock.json`, regenerates the CHANGELOG with the new version section, commits those files as `chore(release): X.Y.Z`, then creates the annotated tag on that commit, so tag, package and CHANGELOG agree at every tag
- `scripts/release.py` treats an archived change as unreleased when its folder is not in the latest tag's tree, so several releases on one day work; it gains a `--yes` flag for non-interactive runs
- `scripts/generate_changelog.py` only files a change under a script-cut tag when that tag's tree contains its archive, orders sections by full tag time, and gains `--release X.Y.Z` to title unreleased changes with the version being cut; history before this change maps exactly as before
- Document in `openspec/AGENTS.md` and `README.md` that the git tag is the authoritative version, and that `package.json` and `CHANGELOG.md` are derived from it by the release script and are never edited by hand
- Release this change as 0.11.3, the first release cut by the new script

## Impact

- Affected specs: `website` (Semantic Version Release Workflow, Automated Changelog)
- Affected code: `scripts/release.py`, `scripts/generate_changelog.py`, `package.json`, `package-lock.json`, `CHANGELOG.md`, `openspec/AGENTS.md`, `README.md`
- No change to the built site

## Request Source

- **Request**: REQ-CYCL-002 (sprint 2026-S1), raised 2026-09-30
