# Changelog

All notable changes to this project are documented in this file. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [Semantic Versioning](https://semver.org/).

## [1.0.2] - 2026-12-23

### Changed

- Added search keywords, a project page link and a short description of the package as an Amharic lorem ipsum generator.

## [1.0.1] - 2026-11-29

### Changed

- Releases are published with npm trusted publishing (GitHub Actions OIDC) instead of an npm access token.

### Fixed

- Smoke and size checks work with npm 12 output.

## [1.0.0] - 2026-11-29

### Added

- Command line tool with `--paragraphs`, `--sentences`, `--words`, `--proverbs`, `--html`, `--json`, `--seed`, `--help` and `--version`.
- Library functions `amharicLorem` and `amharicLoremItems`.
- Verified v1 corpus: 7 proverbs (with transliteration and English meaning), 3 sentences (with English meaning) and 41 words.
- Repeatable output for a given seed and version.
