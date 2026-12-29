# Options of the task nyc_mocha

[\[BOTTOM\]](#example) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

The task runs `node [node options] nyc [nyc options] mocha [mocha options] <files>`.
Its options cover the most used options of these tools. Any other option can be passed on with
`node.opts`, `nyc.opts` and `mocha.opts`.

## Option values

All options are optional. The task checks them before it starts a process:

- **Not set, `undefined`, `null`:** the default applies. `null` resets a value of the task level for one
  target.
- **`false`:** counts as not set, too. Only for an option with the valid values `true` and `false` it is a
  value of its own.
- **Any other value than the valid ones:** the task fails with
  `Invalid value for option '<option>': expected <valid values>, got <value>`. Values are not converted:
  `"false"` is not `false`, and `"90"` is not a number.
- **Unknown options** are ignored, and the task logs a warning that names them, e.g. `nyc.include` instead of
  `nyc.includes`, or `nyc.lines` instead of `nyc.coverage.lines`. An unknown option that is not set (`undefined`,
  `null`) is not named.
- **Functions are not supported.** A function anywhere in the options, also under a key the task does not
  know, makes the task fail before it does any work: the task copies its options with `structuredClone`,
  which rejects a function with a `DataCloneError`.

Options of a target replace the options of the task level with the same name. This applies to `nyc`,
`mocha` and `node` as a whole: a target that sets `nyc: { all: true }` does not inherit the other `nyc`
options of the task level.

A value from outside, e.g. from the environment, is always a string. The task rejects it instead of
guessing its meaning, and `Boolean( "false" )` is `true`. Convert the value yourself:

```javascript
options: { mocha: { color: process.env.MY_COLORS !== "false" }}   // only "false" switches it off
```

### General options

| Option | Valid values | Default | Result |
| --- | --- | --- | --- |
| `cwd` | a non-empty string | `process.cwd()` | working directory of the process; a relative path refers to the directory of the Gruntfile. Relative paths below refer to `cwd`, but `src` does not: see [Working directory](#working-directory) |
| `dryrun` | `true`, `false` | `DRYRUN`, else `false` | `true`: only print the command line, run no tests; see [Dry run](#dry-run) |
| `quiet` | `true`, `false` | `false` | `true`: no output of nyc and mocha, not even of failed tests; the task still fails if they fail |
| `node`, `nyc`, `mocha` | an object | `{ }` | the options below |
| any option | any other value | – | the task fails |

### Working directory

`src` always refers to the directory of the Gruntfile, also if `cwd` is set. The paths in the other options,
e.g. `nyc.includes` and `nyc.coverage.dir`, refer to `cwd`. A target that runs the tests of a sub-project in
`packages/a` therefore names this folder twice:

```javascript
sub: {
  src: "packages/a/test/**/*.spec.js",                // from the directory of the Gruntfile
  options: { cwd: "packages/a", nyc: { includes: [ "src/**/*.js" ]}}   // measures packages/a/src/
}
```

The ignore patterns of mocha, in `mocha.opts` or in its configuration file, refer to `cwd` as well. mocha
compares them with the path of a test file as seen from `cwd`, e.g. `test/slow/a.spec.js`: write
`[ "--ignore", "test/slow/**" ]`, without `./` in front. Absolute paths in `src` stay absolute; only absolute
patterns or patterns that start with `**/` match them.

### Patterns without a file

If the patterns in `src` match no file, the task logs a warning that names them. mocha then gets no test file
and decides itself which tests run: those of its configuration file, else those in `./test`. A typing error in
`src` can therefore run other tests, and the task still succeeds.

This is **deprecated: from version 4.0.0 on, the task fails, also in a [dry run](#dry-run).** It does not apply to a
target that names no patterns: leave `src` out if you want mocha to choose the tests.

If only some of the patterns match no file, the task logs a warning that names these patterns, and runs the tests
of the others. Patterns that exclude files (`!…`) are not named. **This stays a warning, also from version 4.0.0 on:**
a single pattern without a file can be intended, e.g. for a test folder that does not exist yet.

### Many test files on Windows

The task passes every test file on the command line, and Windows limits its length to 32,767 characters. With more,
the task fails with `spawn ENAMETOOLONG`. About 600 files with paths of 50 characters fit; with `cwd`, the path as
seen from `cwd` counts, and with an absolute pattern in `src` the absolute path.

To avoid the limit, leave `src` out and let mocha find the files. It gets only the pattern, which refers to `cwd`:

```javascript
many: { options: { mocha: { opts: [ "test/**/*.spec.js" ]}}}   // no src: mocha finds the test files
```

Instead of `mocha.opts`, `spec` in the configuration file of mocha works as well. Without `src`, the task cannot
warn of [patterns without a file](#patterns-without-a-file). The other way is to split the tests into several
targets, each with its own `src`.

### Runs that measure no file

If nyc measures no file, it counts every threshold as met, and the task succeeds. This happens e.g. with a
typing error in `nyc.includes`, or if the tests load none of the files and `nyc.all` is not set. If
`nyc.coverage.check` is `true`, the task then logs a warning; it still succeeds. **This stays a warning, also in
later major versions:** nyc accepts such a run itself, and tests that load none of the files to measure can be
intended.

The task reads the raw data of nyc for this, in `nyc.temp` or in the default folder `.nyc_output`. It logs no
warning if thresholds or another folder are set elsewhere, i.e. in the configuration file of nyc or in
`nyc.opts`.

### ES modules

nyc does not measure ES modules that are loaded with `import`. Without `nyc.all`, they are missing in the
report, and the thresholds do not count them: a threshold of 100 % can be met although such a module is not
covered. The task warns only if nyc measured no file at all. With `nyc.all: true`, they count as not covered,
even if tests run them.

### Options of node

| Option | Valid values | Default | Result |
| --- | --- | --- | --- |
| `node.exec` | a non-empty string | `process.execPath` | path of the Node.js binary for nyc and the tests; see below if it is not set |
| `node.opts` | an array of strings | none | [options of node](https://nodejs.org/api/cli.html), passed on unchanged; only for the process of nyc, not for the tests |

If `node.exec` is not set, nyc runs with the Node.js that runs Grunt, and the tests run with the `node` found in
`PATH`. They differ only if Grunt was started with another Node.js. If `node.exec` is set, `mocha.exec` must be the
path of a script, not a command such as `"mocha"`. A test that starts `node` itself always gets the one in `PATH`.

nyc starts the tests in another process, which does not get `node.opts`. Options of Node.js for the tests belong in
`mocha.opts` or in the configuration file of mocha, e.g. `mocha: { opts: [ "--expose-gc" ]}`: mocha then runs the
tests in a process with these options. The environment variable `NODE_OPTIONS` reaches all processes.

### Options of nyc

If an option is not set, nyc uses its configuration file or its own default. See `npx nyc --help`.

| Option | Valid values | Option of nyc | Result |
| --- | --- | --- | --- |
| `nyc.all` | `true`, `false` | `--all` | `true`: measure all files of the project, not only those that a test loads; files without a test count as not covered, also for the thresholds. `false`: not passed on |
| `nyc.clean` | `true`, `false` | `--clean` | clean the folder for raw coverage data before the run |
| `nyc.coverage` | an object | | the options in the next table |
| `nyc.excludes` | an array of strings | `--exclude` | files and folders that are not measured; the list replaces the default excludes of nyc, e.g. for test files and `coverage/`, instead of extending them. `node_modules/` stays excluded |
| `nyc.exec` | a non-empty string | | path of the start script of nyc; default: the installed nyc |
| `nyc.extensions` | an array of strings | `--extension` | file extensions to handle in addition to `.js` |
| `nyc.includes` | an array of strings | `--include` | files and folders that are measured |
| `nyc.opts` | an array of strings | | any other options of nyc, passed on unchanged. Write a switch at the end of the list with its value, e.g. `--skip-full=true`: otherwise nyc takes the path of mocha for the value, and reads the options of mocha as its own |
| `nyc.requires` | an array of strings | `--require` | modules to load before the tests, see [sourcemap support](sourcemapsupport.md) |
| `nyc.sourcemap.create` | `true`, `false` | `--produce-source-map` | create source maps, see [sourcemap support](sourcemapsupport.md) |
| `nyc.sourcemap.use` | `true`, `false` | `--source-map` | detect and use source maps, see [sourcemap support](sourcemapsupport.md) |
| `nyc.temp` | a non-empty string | `--temp-dir` | folder for raw coverage data |

| Option | Valid values | Option of nyc | Result |
| --- | --- | --- | --- |
| `nyc.coverage.dir` | a non-empty string | `--report-dir` | folder for the reports |
| `nyc.coverage.reporter` | an array of strings | `--reporter` | the reporters, e.g. `[ "html", "text-summary" ]` |
| `nyc.coverage.check` | `true`, `false` | `--check-coverage` | `true`: the task fails if the coverage is below a threshold. `false`: not passed on, and the options below have no effect. See [Runs that measure no file](#runs-that-measure-no-file) |
| `nyc.coverage.perfile` | `true`, `false` | `--per-file` | `true`: check the thresholds for every file |
| `nyc.coverage.branches` | a number from 0 to 100 | `--branches` | threshold in % |
| `nyc.coverage.functions` | a number from 0 to 100 | `--functions` | threshold in % |
| `nyc.coverage.lines` | a number from 0 to 100 | `--lines` | threshold in % |
| `nyc.coverage.statements` | a number from 0 to 100 | `--statements` | threshold in % |

### Options of mocha

If an option is not set, mocha uses its configuration file or its own default. See `npx mocha --help`.

| Option | Valid values | Option of mocha | Result |
| --- | --- | --- | --- |
| `mocha.bail` | `true`, `false` | `--bail` | stop after the first failed test |
| `mocha.color` | `true`, `false` | `--color` | `true`: force colored output. `false`: not passed on |
| `mocha.exec` | a non-empty string | | path of the start script of mocha; default: the installed mocha |
| `mocha.exit` | `true`, `false` | `--exit` | `true`: end the process after the tests. `false`: not passed on |
| `mocha.opts` | an array of strings | | any other options of mocha, also [options of node](#options-of-node) for the tests, passed on unchanged |
| `mocha.recursive` | `true`, `false` | `--recursive` | `true`: look for tests in subfolders. `false`: not passed on |
| `mocha.timeout` | a number of at least 0 | `--timeout` | time limit of a test in milliseconds; `0` switches it off |
| `mocha.ui` | a non-empty string | `--ui` | the interface, e.g. `"tdd"` |

Every entry of a list is a string, also a number: write `[ "--retries", "2" ]`, not `[ "--retries", 2 ]`.

## Dry run

A dry run only prints the command line. **No test runs, and the task succeeds.** It logs the same warnings about
`src` and unknown options as a real run. From version 4.0.0 on, a dry run fails if the patterns in `src` match no
file, because it shows what the real run would do (see [Patterns without a file](#patterns-without-a-file)).

The first of these that is set applies:

1. the option `dryrun`,
2. the environment variable `DRYRUN`,
3. the default `false`.

| Value of the option `dryrun` | Result |
| --- | --- |
| `true` | dry run |
| `false` | the tests run, also if `DRYRUN` is `"true"` |
| not set, `undefined`, `null` | `DRYRUN` decides |
| any other value (also `"true"` and `"false"`) | the task fails |

| Value of the environment variable `DRYRUN` | Result |
| --- | --- |
| `"true"` | dry run |
| `"false"` | the tests run |
| not set, `""` | the default `false`: the tests run |
| any other value (`"1"`, `"yes"`, `"TRUE"`) | the task fails with `Invalid value for environment variable 'DRYRUN': expected "true" or "false", got <value>` |

`DRYRUN` is read only if the option is not set. The variable is meant for all db-developer Grunt
plugins with a `dryrun` option, so that one variable sends all of them into a dry run without a change
to the Gruntfile:

```bash
DRYRUN=true grunt nyc_mocha
```

A target that must always run sets the option, which wins over the variable:

```javascript
test: { src: "./src/test/**/*.spec.js", options: { dryrun: false }}   // runs the tests, also with DRYRUN=true
```

The task reads `DRYRUN` since version 3.0.0. If your environment already sets `DRYRUN` for another tool,
the task now runs dry (`"true"`) or fails (any value but `"true"`, `"false"` and `""`). Set the option
`dryrun` in the targets, or empty the variable for the Grunt run, which counts as not set:

```bash
DRYRUN= grunt nyc_mocha
```

## Example

A configuration for the package `load-grunt-config-files`:

```javascript
// .config/grunt/nyc_mocha.js
module.exports = function ( grunt, options ) {
  return {
    options: {                                        // task level: for every target
      mocha: {
        color:          true
      }
    },
    test: {
      src: "./src/test/**/*.spec.js",
      options: {
        nyc: {
          all:          true,                         // also measure files without a test ...
          includes:     [ "src/lib/**/*.js" ],        // ... but only the source files
          coverage: {
            dir:        "dist/coverage",
            reporter:   [ "html", "text-summary" ],
            check:      true,
            lines:      90,
            branches:   90
          }
        }
      }
    },
    quick: {
      src: "./src/test/**/*.spec.js",
      options: {
        mocha: {                                      // replaces mocha of the task level
          bail:         true,
          opts:         [ "--retries", "2" ]
        }
      }
    }
  };
};
```

[\[TOP\]](#options-of-the-task-nyc_mocha) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)
