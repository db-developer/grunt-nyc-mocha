# Roadmap

[\[BOTTOM\]](#feedback) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

Where `grunt-nyc-mocha` is meant to go: the goal of its further
development, the current state, the planned releases, known limits and
collected ideas. Nothing here is a promise. A date is a plan, the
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
- The task fails if the patterns in `src` match no file. If only some of them
  match no file, or if a run measures no file, it logs a warning and still
  succeeds.
- With `cwd`, the tests of a sub-project run and are measured in its own
  directory.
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
| 4.0.0 | major | Fail for patterns without a file | implemented, not released |
| 5.0.0 | major | Remove `node.options` | announced |

<!-- volatile begin: legend of the marks; check it on every update, do not copy it unchanged -->

📦 implemented, waiting for the release

<!-- volatile end -->

### 4.0.0: fail for patterns without a file

Planned for 2027-01-03.

A major release contains only breaking changes that an earlier release has
announced. One is announced for 4.0.0 so far:

- 📦 **Patterns in `src` that match no file make the task fail.** Deprecated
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

[\[TOP\]](#roadmap) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

<!-- template version: 2026-12-28 08:38 -->
