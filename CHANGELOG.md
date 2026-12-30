# Changelog

[\[BOTTOM\]](#100---2021-07-26) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[LICENSE\]](LICENSE) • [\[README\]](README.md)

This file records every change that affects users of the package, including changes to what its documentation says. Changes to files that only concern the repository, updates of devDependencies and pure revisions of the documentation (typos, style, rewording) are not recorded. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), with the deviations listed in [docs/design-decisions.md](docs/design-decisions.md); versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased] - \<date\>

### Added

- No additions yet

### Changed

- No changes yet

### Deprecated

- No deprecations yet

### Removed

- No removals yet

### Fixed

- No fixes yet

### Security

- No security fixes yet

## [4.0.0] - \<date\>

### Changed

- **Breaking:** The task fails if the patterns in `src` match no file, also in
  a dry run. The error names the patterns. Before, the task logged a warning
  and let mocha choose the tests. Leave `src` out to let mocha choose them
  (#148)

## [3.1.2] - \<date\>

### Changed

- The examples in the README, in `docs/options.md` and in
  `docs/sourcemapsupport.md` use `load-grunt-config-files` instead of
  `load-grunt-config`, which is no longer maintained (#218)
- The example in the README loads the plugins with `load-grunt-plugin-tasks`
  instead of `load-grunt-tasks` (#220)
- `README.md`, `AI.md` and `CHANGELOG.md` no longer link to `AGENTS.md`, which
  is no longer part of the repository (#230)

## [3.1.1] - 2026-12-28

### Fixed

- With `--stack`, a failed task prints the stack trace of its error. The
  message of the error is now part of Grunt's warning, instead of a line of
  its own in front of `Task "..." failed` (#201)

## [3.1.0] - 2026-12-28

### Added

- If only some of the patterns in `src` match no file, the task logs a warning
  that names them, e.g. a pattern with a typing error. The tests of the other
  patterns run as before (#153)
- A warning if nyc measured no file although `nyc.coverage.check` is `true`,
  e.g. because of a typing error in `nyc.includes`. nyc counts every threshold
  as met then, and the task still succeeds. See `docs/options.md`, section
  "Runs that measure no file" (#155)
- A warning that names the options the task does not know, e.g. `nyc.include`
  instead of `nyc.includes`. Before, it ignored them without a message. The run
  itself does not change (#147)

### Changed

- The message for the deprecated option `node.options` and the README name the
  version that removes the option: 5.0.0 (#154)
- The README, section "versioning", classifies bug fixes that restore
  documented behavior but can make a run fail that succeeded by mistake
  before as a minor change (#156)
- `docs/options.md`, section "Many test files on Windows", describes the limit
  for the length of the command line (`spawn ENAMETOOLONG`) and how to avoid
  it (#172)
- `docs/options.md`, section "ES modules", says that nyc does not measure ES
  modules that are loaded with `import`, and what this means for the
  thresholds (#176)

### Deprecated

- Patterns in `src` that match no file: mocha gets no test file and decides
  itself which tests run, e.g. those in `./test`, and the task succeeds. The
  task now logs a warning that names the patterns; from version 4.0.0 on, it
  fails, also in a dry run. A target without `src` is not affected (#140, #166)

### Fixed

- With a relative path in the option `cwd`, nyc measures the files of this
  directory. Before, it found none, and the thresholds in `nyc.coverage` were
  met without a measured file: a run that passed until now can miss them (#137)
- If `cwd` is another directory than that of the Gruntfile, mocha finds the
  test files of `src`. It gets them relative to `cwd`, so its ignore patterns
  refer to `cwd` as well. If `src` was written as seen from `cwd` and a file
  with the same path exists in both directories, the task now runs the one in
  the directory of the Gruntfile; before, it ran the one in `cwd`. Put the
  directory in front, e.g. `packages/a/test/*.spec.js`. `docs/options.md`,
  section "Working directory", says which directory the paths refer to
  (#137, #169, #173)
- The example in `docs/options.md` failed its own coverage thresholds, because it
  also measured configuration files and the coverage report. It now measures only
  the source files, with `nyc.includes`. The description of `nyc.excludes` says
  that the option replaces the default excludes of nyc (#138)
- Options of Node.js in `mocha.opts` and in the configuration file of mocha, e.g.
  `--expose-gc`, take effect with mocha 11 and earlier as well. Before, they were
  ignored without a message: a run with an invalid option of Node.js that passed
  until now can fail. `docs/options.md` says that `node.opts` applies only to the
  process of nyc, not to the tests (#168)
- `node.exec` applies to the tests as well. Before, only nyc ran with this
  Node.js, and the tests ran with the `node` found in `PATH`, without a message:
  a run that passed until now can fail with the intended version. If `node.exec`
  is set, `mocha.exec` must be the path of a script (#170)
- With `nyc.all: true`, nyc read options in `mocha.opts` as its own: with
  `[ "--reporter", "dot" ]`, the task failed although all tests passed, and
  files named with `--exclude` were not measured. nyc now ignores the options
  of mocha: a run that passed until now can miss its thresholds.
  `docs/options.md` says how to write a switch at the end of `nyc.opts` (#171)

## [3.0.0] - 2026-12-27

This release contains breaking changes. The first section of
[README.md](README.md) lists them and says what to do.

### Added

- The environment variable `DRYRUN` switches on a dry run: with `DRYRUN=true`,
  the task prints the command line and runs **no tests**, unless the option
  `dryrun` is `false`. If your environment already sets `DRYRUN` for another
  tool, see `docs/options.md`, section "Dry run" (#77)
- The option `quiet` is documented: it suppresses the output of nyc and
  mocha (#95)

### Changed

- **Breaking:** An invalid option value makes the task fail, with a message
  that names the option, the valid values and the value. Before, many of them
  were ignored or converted: `mocha: { color: "false" }` switched colors on.
  Numbers have to be numbers, so `timeout: "2000"` fails as well. `false`
  still means "not set" (#50, #111)
- **Breaking:** `0` is passed on as `mocha.timeout` and as a threshold in
  `nyc.coverage`; before, nyc and mocha used their own default (#111)
- **Breaking:** The plugin requires mocha 7.0.0, nyc 14.0.0 and grunt 1.3.0 or
  later. The ranges of these peer dependencies are open upwards: newer
  versions, also new major versions, are allowed without a release of this
  plugin (#70)
- `lib/index.js` is no longer minified and no longer contains an inline source
  map: the code in `node_modules` is readable, with its doc comments, and the
  file is smaller (#78)
- The npm package contains `AI.md` and `CHANGELOG.md` (#76)
- `homepage` in `package.json` is <https://www.slashlib.org/grunt-nyc-mocha>
  (#72)
- The README, section "versioning", classifies reading an environment variable
  that all db-developer Grunt plugins share as minor, and making the task fail
  where it succeeded before as major (#86)
- The README says that functions in the options are not supported (#128)
- `CHANGELOG.md` says what it records and which conventions it follows,
  and the section `[Unreleased]` lists all six kinds of change of Keep a
  Changelog (#47)
- `AI.md` follows the current template: it lists GitHub Copilot and Ollama
  among the AI tools and plugins used (#49)

### Deprecated

- The option `node.options`: use `node.opts` instead. It still works; the task
  logs that it is deprecated (#93)

### Removed

- **Breaking:** The npm package no longer contains `docs/`. The documentation
  stays available on GitHub (#76)

### Fixed

- **Breaking:** The documented option `node.opts` is passed to node; before, it
  had no effect (#93)
- **Breaking:** The option `nyc.all` is passed to nyc; before, it had no
  effect. With `nyc.all: true`, files that no test loads count as well, and
  the coverage can drop below your thresholds (#92)
- `mocha.bail: false` no longer stops after the first failed test with
  mocha 12, and `mocha.bail: true` no longer causes a warning (#117)
- If a run fails, the task names the exit code of nyc and mocha or the signal
  that ended them; before, it printed only `Error`. If the run cannot be
  started, for example because `cwd` does not exist, the task names the reason
  and fails like any other task; before, Grunt ended at once, also with
  `--force`, and could name the wrong file (#123)
- The first usage example in the README runs: it loads `grunt-nyc-mocha` and
  has no syntax error (#94)

## [2.1.0] - 2026-12-27

This release announces the breaking changes of 3.0.0 and does not change the
behavior of the task. See the first section of [README.md](README.md).

### Added

- `docs/obsidian.md` explains the Obsidian vault and its plugins; the
  plugin folders carry their license texts (#39)

### Changed

- The README lists what changes with 3.0.0 and asks you to try 3.0.0 before
  you switch (#100)
- The README, section "versioning", states that a breaking change is
  announced as deprecated in a minor release before the major release that
  makes it, and that its issue carries the label `breaking` (#87)

### Deprecated

- Invalid option values that the task ignores or converts: with 3.0.0 they
  make the task fail (#100)
- The undocumented option `node.options`: use `node.opts` as soon as you
  use 3.0.0; before 3.0.0, `node.opts` has no effect (#100)
- mocha before 7.0.0, nyc before 14.0.0 and grunt before 1.3.0: 3.0.0
  requires these versions or later (#100)
- The folder `docs/` in the npm package: 3.0.0 no longer contains it; the
  documentation stays available on GitHub (#100)

## [2.0.2] - 2026-12-11

### Changed

- Updated the devDependency `grunt-jsdoc2md` to 2.0.0 and regenerated the API
  documentation with it; version 1.x wrote no files, so `docs/` was out of
  date (#17)
- Sorted the main navigation lines in `README.md`, `CHANGELOG.md` and
  `AI.md` alphabetically, `[API]` included (#19)
- ESLint lints the whole code base (`Gruntfile.js`, `.config/`, `src/`), not
  only `src/lib/`, with separate config sections for production code
  (`src/lib/`, `src/scripts/`, `src/tasks/`; Node.js globals only), tests
  (mocha globals) and tool configuration; `ignores` is a global ignore now.
  Fixed the findings: an octal literal and an unused variable in
  `.config/grunt/`, unused bindings in the tests (#5)
- `copy:test` copies optional test input files from `src/test/templates/`
  instead of `src/test/template/`, as in the project structure conventions
  (#23)
- Updated the devDependencies `grunt-call-npm` 2, `grunt-check-outdated` 2
  and `grunt-jsonfile` 2 (#26)
- Updated the devDependency `grunt-jsdoc2md` to ^2.1.1 and regenerated the API
  documentation: every page ends with a markdownlint directive and has LF
  line endings (#28)
- Removed stale API pages in `docs/api.md/` whose sources no longer exist: `lib.md`, `options/nycmocha.md` (#30)
- Updated the devDependencies `grunt-call-npm` 2.0.1 and `grunt-check-outdated`
  2.1.0 (#32)
- Removed the unused `.config/grunt/move.js`, a leftover of the old packing
  chain; `grunt dist` packs `build/` with `call_npm:pack` (#25)
- `grunt docs` removes the generated API documentation (`docs/api.md/`,
  `docs/api.index.md`) before jsdoc2md writes it again, so pages of removed
  sources disappear and the package always gets current documentation (#7)

### Fixed

- ESLint parses the CommonJS sources as `commonjs` instead of `module`:
  `ecmaVersion` and `sourceType` moved from `parserOptions` to
  `languageOptions`, where ESLint's flat config reads them (#6)

## [2.0.1] - 2026-12-10

### Changed

- Removed the dependencies badge: its data source, Libraries.io, was shut
  down (#11)
- `README.md` uses `<code>` elements again, as before 2.0.0; a markdownlint
  directive in the file allows them
- `AI.md` describes the CommonJS code base instead of TypeScript
- Updated the devDependency `@rollup/plugin-node-resolve` to 16.1

### Fixed

- The ESLint target names `Gruntfile.js` instead of `gruntfile.js`, so the
  Gruntfile is linted on case-sensitive file systems (#4)
- `mocha` and `nyc` are declared as `peerDependencies`, so npm installs them
  with `grunt-nyc-mocha` unless the project provides its own versions;
  `build/package.json` keeps the `peerDependencies` (#12)

## [2.0.0] - 2026-12-09

### Added

- Obsidian vault configuration (`.obsidian/`) for the project documentation
- Internal helper `resolveFirst` in `lib/utils` (resolves the first of several
  module paths)
- `createTaskFunction` in `lib/index.js`: creates the function Grunt calls
  for the `nyc_mocha` task (#1)
- `AGENTS.md` with the rules for AI agents working in this repository
- Section "versioning" in `README.md`: the public interface and which
  changes are major, minor or patch

### Changed

- **Breaking:** requires Node.js 24 or later (`engines.node` is now `>=24`)
- Updated all devDependencies to their latest versions, among them
  `mocha` 12, `grunt-eslint` 27 (ESLint 10) and `@babel/core` 8
- Added `@eslint/js` and `globals` as devDependencies (required by the ESLint
  configuration since ESLint 10)
- Moved the configuration folder from `.conf/` to `.config/`
- Moved the tests from `src/test/any/` to `src/test/lib/`
- Moved the GitLab CI configuration from `.gitlab-ci.yml` to
  `.gitlab/workflows/ci.yml` (requires a GitLab project setting, see #2)
- GitHub workflows run on Node.js 24
- Release workflow: runs only for a published GitHub release whose tag
  matches the version in `package.json` and that is not yet on npm; runs
  tests (including `check_outdated`), coverage, API documentation, build
  and `grunt dist`, and publishes the packed `.tgz`. The manual start
  (`workflow_dispatch`) and the `deploy` step are gone
- CI workflow: current action versions, an ESLint step and a manual start
  (`workflow_dispatch`)
- Updated `homepage` in `package.json`
- Added and corrected JSDoc annotations for the API documentation
- `README.md` and `CHANGELOG.md` follow the templates of the documentation
  conventions (order of title, badges and navigation; complete navigation
  lines)

### Fixed

- Mocha 12 is found again: it no longer ships `bin/_mocha`, so
  `bin/mocha.js` is used as a fallback (#3)
- The `nyc_mocha` task no longer reports completion before the test
  process has finished: it uses `this.async()`, and a failed run fails the
  task (`done( false )` instead of `grunt.fail.fatal`). The task function
  is now covered by tests (#1)

## [1.3.0] - 2026-03-12

### Added

- Added many additional tests

### Changed

- Removed istanbul from buildchain
- Introduced nyc in buildchain
- Completely overhauled code
- Switched build process from istanbul to nyc

## [1.2.0] - 2024-07-01

### Added

- Added eslint settings for vscode (using older eslint version than grunt)

### Changed

- Updated dependencies (versions) in package.json
- Dropped support for nodejs versions prior 18, see:
  <https://nodejs.org/en/about/releases/>
- Changed eslint config file to flat
- Moved 'old' (conflicting) eslint config files for vscode to .conf/vscode

## [1.1.0] - 2022-02-09

### Changed

- Updated dependencies (versions) in package.json
- Dropped support for nodejs versions prior 12, see:
  <https://nodejs.org/en/about/releases/>
- Changed filename gruntfile.js to Gruntfile.js to satisfy build process on
  gitlabrunner 'image: node:latest' (linux) WTF?! (yes, really)

## [1.0.0] - 2021-07-26

After using the plugin for more than 8 months in various projects, I think
the time has come to switch to a stable major release number.

### Added

- Added CHANGELOG.md

### Changed

- Switched to "stable" version 1.x
- README.md set link CHANGELOG.md
- package.json set to <https://www.slashlib.org/?page_id=477>
- updated mocha dependency
- updated various developer dependencies

[\[TOP\]](#changelog) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[LICENSE\]](LICENSE) • [\[README\]](README.md)

<!-- markdownlint-configure-file { "MD024": { "siblings_only": true }, "template-version": "2026-12-17 21:44" } -->
