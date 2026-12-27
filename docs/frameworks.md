# Frameworks

[\[BOTTOM\]](#feedback) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

This page lists the frameworks and tools that `grunt-nyc-mocha` uses.
Grunt (`>=1.3.0`), mocha (`>=7.0.0`) and nyc (`>=14.0.0`) are peer
dependencies: the project that loads the plugin with
`grunt.loadNpmTasks()` provides them, and this repository also lists them
as devDependencies. `source-map-support` is the only runtime dependency.
All other tools are devDependencies.

## Runtime

### [mocha](https://mochajs.org/) (peer dependency)

Runs the tests of the project that uses the plugin. The task starts it
through nyc, in a process of its own for every target.

### [nyc](https://istanbul.js.org/) (peer dependency)

Measures the code coverage of these tests and checks the thresholds. See
[Using Istanbul with Mocha](https://istanbul.js.org/docs/tutorials/mocha/).

### [source-map-support](https://www.npmjs.com/package/source-map-support)

Provides source map support for stack traces in Node.js. Only the script
`grunt-nyc-mocha/scripts/sourcemapsupport` uses it, see
[sourcemap support](sourcemapsupport.md).

## Build and test

### [Grunt](https://gruntjs.com/)

The task runner of this repository. It runs linting, tests, coverage,
build and packaging. This entry includes the Grunt plugins in the
`devDependencies` of `package.json`. The tasks and their order are
described in [Grunt tasks](grunt.md).

### [ESLint](https://eslint.org/)

Statically analyzes the sources and finds problems before the tests run.
This project uses the recommended rules only
(`.config/eslint/eslint.config.js`).

### [mocha](https://mochajs.org/)

The test framework. The tests in `src/test/lib/` run in a fixed order,
set by their file names.

### [expect.js](https://github.com/Automattic/expect.js)

The assertion library of the unit tests.

### [proxyquire](https://github.com/thlorenz/proxyquire)

Replaces modules that a module under test requires, for tests at the
system boundaries.

### [nyc](https://istanbul.js.org/)

Measures code coverage while mocha runs. The thresholds are 100 % for
lines, statements, functions and branches, for all files together.

### [rollup.js](https://rollupjs.org/)

Bundles the entry module `src/lib/index.js` into `build/lib/index.js`
(CommonJS).

### [@rollup/plugin-commonjs](https://github.com/rollup/plugins/tree/master/packages/commonjs)

Lets Rollup bundle the CommonJS sources.

### [grunt-call-rollup](https://github.com/db-developer/grunt-call-rollup)

Runs Rollup from Grunt (task `call_rollup`) with the configuration file
`.config/rollup/rollup.config.cjs`.

## Feedback

Do you feel this page is missing essential information? Found a typo?
Please file an issue on
[GitHub](https://github.com/db-developer/grunt-nyc-mocha/issues).

[\[TOP\]](#frameworks) • [\[AGENTS\]](../AGENTS.md) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

<!-- template version: 2026-12-23 16:10 -->
