# Roadmap

[\[BOTTOM\]](#feedback) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

Where `grunt-nyc-mocha` is meant to go: the goal of its further
development, the current state, the planned releases, known limits and
collected ideas. Nothing here is a promise. There are no dates, the
content of a planned release can change, and an idea is not a decision.
Work is tracked as issues in the repository; released changes are listed
in [CHANGELOG.md](../CHANGELOG.md).

## Goal

A thin Grunt task that runs tests with mocha and measures their coverage
with nyc. The task checks its options, turns them into one command line
and leaves the tests and the coverage to mocha and nyc. A run that
succeeds should mean that the intended tests ran and the intended files
were measured: a mistake in the configuration should be visible.

## Current state

- The multi-task `nyc_mocha` starts one process per target, with the mocha
  and nyc of the project that uses the plugin (peer dependencies).
- Every known option is validated before the process starts, and unknown
  options are named in a warning. Other options of node, nyc and mocha are
  passed on with `node.opts`, `nyc.opts` and `mocha.opts`.
- `dryrun` and the environment variable `DRYRUN` only print the command
  line.
- If a run fails, the task names the exit code or the signal; if it cannot
  start, the task names the cause.
- The packed plugin is tested with the current and with the lowest
  supported versions of Grunt, mocha and nyc.

## Planned releases

The README, section [versioning](../README.md#versioning), defines what a
major, a minor and a patch release may change. Patch releases are not
planned: they follow when a bug is fixed.

| Version | Kind | Topic | State |
| --- | --- | --- | --- |
| 3.1.0 | minor | Working directory and warnings for mistakes in the configuration | implemented, not released |
| 4.0.0 | major | Fail for patterns without a file | announced |
| 5.0.0 | major | Remove `node.options` | announced |

✔️ implemented, not released yet

### 3.1.0: working directory and warnings for mistakes in the configuration

- ✔️ **`cwd` works for sub-projects.** A relative path in `cwd` is applied
  once, so nyc measures the files of this directory and the coverage
  thresholds apply. mocha finds the test files of `src`, also if `cwd` is
  another directory than that of the Gruntfile
  ([#137](https://github.com/db-developer/grunt-nyc-mocha/issues/137)),
  and its ignore patterns refer to `cwd`
  ([#169](https://github.com/db-developer/grunt-nyc-mocha/issues/169)).
- ✔️ **A warning for patterns without a file.** If the patterns in `src` match
  no file, mocha decides which tests run. The task names the patterns and
  announces that it fails from 4.0.0 on
  ([#140](https://github.com/db-developer/grunt-nyc-mocha/issues/140)).
- ✔️ **A warning for a single pattern without a file.** If other patterns in
  `src` match, their tests run, and the task names the patterns that match
  no file
  ([#153](https://github.com/db-developer/grunt-nyc-mocha/issues/153)).
- ✔️ **A warning if no file was measured.** nyc counts every threshold as met
  if it measures no file, e.g. because of a typing error in `nyc.includes`.
  The task now says so (see
  [runs that measure no file](options.md#runs-that-measure-no-file);
  [#155](https://github.com/db-developer/grunt-nyc-mocha/issues/155)).
- ✔️ **A warning for unknown options.** The task names the options it does
  not know, e.g. `nyc.include` instead of `nyc.includes`. Before, it
  ignored them without a message. The run itself does not change
  ([#147](https://github.com/db-developer/grunt-nyc-mocha/issues/147)).
- ✔️ **Options of Node.js reach the tests.** Options of Node.js in
  `mocha.opts` and in the configuration file of mocha, e.g.
  `--expose-gc`, take effect with every supported version of mocha, not
  only from mocha 12 on
  ([#168](https://github.com/db-developer/grunt-nyc-mocha/issues/168)).
- ✔️ **`node.exec` applies to the tests.** If the option is set, the tests run
  with this Node.js, not only nyc
  ([#170](https://github.com/db-developer/grunt-nyc-mocha/issues/170)).
- ✔️ **`nyc.all` works together with options of mocha.** nyc no longer reads
  the options in `mocha.opts` as its own
  ([#171](https://github.com/db-developer/grunt-nyc-mocha/issues/171)).
- ✔️ **A corrected example.** The example in [the options](options.md#example)
  meets its own thresholds
  ([#138](https://github.com/db-developer/grunt-nyc-mocha/issues/138)).

### 4.0.0: fail for patterns without a file

A major release contains only breaking changes that an earlier release has
announced. One is announced for 4.0.0 so far:

- **Patterns in `src` that match no file make the task fail.** Deprecated
  since 3.1.0. To prepare, correct the patterns that the warning names, or
  leave `src` out if mocha is meant to choose the tests. A dry run fails as
  well, because it shows what the real run would do. A single pattern
  without a file stays a warning, as long as another one matches (see
  [patterns without a file](options.md#patterns-without-a-file);
  [#148](https://github.com/db-developer/grunt-nyc-mocha/issues/148)).

### 5.0.0: remove `node.options`

- **The option `node.options` is removed.** Deprecated since 3.0.0. To
  prepare, rename it to `node.opts`; the values stay the same. After the
  removal it is an unknown option: it has no effect, and the task names it
  in a warning
  ([#149](https://github.com/db-developer/grunt-nyc-mocha/issues/149)).

## Known limits

- nyc accepts a run without a measured file: every threshold counts as met.
  The task warns, but succeeds, and this is meant to stay so (see
  [runs that measure no file](options.md#runs-that-measure-no-file)).
  It cannot warn if the thresholds or the
  folder for the raw data are set only in the configuration file of nyc or
  in `nyc.opts`.
- nyc does not measure ES modules that are loaded with `import`. The task
  warns only if nyc measured no file at all (see
  [ES modules](options.md#es-modules)).
- With `quiet: true`, the output of nyc and mocha is lost. If the run
  fails, the task can name only the exit code, not the failed test.
- Windows limits the length of the command line, and with it the number of
  test files of a target (see
  [many test files on Windows](options.md#many-test-files-on-windows)).
- Newer versions of Grunt, mocha and nyc are allowed without an upper
  bound. Only the current and the lowest supported versions are tested.
- Functions in the options are not supported (see
  [option values](options.md#option-values)).

## Ideas and open questions

None yet.

## Feedback

Do you feel this page is missing essential information? Found a typo?
Please file an issue in the repository of this project.

[\[TOP\]](#roadmap) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

<!-- template version: 2026-12-27 15:24 -->
