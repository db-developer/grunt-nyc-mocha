# grunt-nyc-mocha #

grunt task for running tests and coverage, based on nyc and mocha.

[![npm version](https://img.shields.io/npm/v/grunt-nyc-mocha?color=blue)](https://www.npmjs.com/package/grunt-nyc-mocha)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![jsdoc](https://img.shields.io/static/v1?label=jsdoc&message=%20api%20&color=blue)](https://jsdoc.app/)
[![Built with Grunt](https://cdn.gruntjs.com/builtwith.svg)](https://gruntjs.com/)
![Build & Test](https://github.com/db-developer/grunt-nyc-mocha/actions/workflows/ci.yml/badge.svg)
[![codecov](https://codecov.io/gh/db-developer/grunt-nyc-mocha/branch/master/graph/badge.svg)](https://codecov.io/gh/db-developer/grunt-nyc-mocha)

[\[BOTTOM\]](#versioning) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[CHANGELOG\]](CHANGELOG.md) • [\[LICENSE\]](LICENSE)

## ⚠️ switching to version 4.0.0 ##

Version 4.0.0 contains one breaking change. If you come from version 2 or
earlier, read [switching to version 3.0.0](#️-switching-to-version-300) as well.

| What changed | What to do |
| --- | --- |
| **The task fails if the patterns in `src` match no file**, also in a dry run. Since version 3.1.0, it logged a warning, and mocha decided which tests run | Correct the patterns that the error message names, or leave `src` out if mocha is meant to choose the tests. See [patterns without a file](docs/options.md#patterns-without-a-file) |

## ⚠️ switching to version 3.0.0 ##

Version 3.0.0 contains breaking changes. **Try it in a branch before you
switch**, and check that your tests still run and your coverage still meets
your thresholds.

| What changed | What to do |
| --- | --- |
| **An invalid option value makes the task fail.** Before, many of them were ignored or converted: `mocha: { color: "false" }` switched colors on | Correct the value that the error message names. [All options and their valid values](docs/options.md) |
| **Numbers have to be numbers:** `timeout: "2000"` fails | Write `timeout: 2000` |
| **`0` is passed on** as `mocha.timeout` and as a threshold. Before, mocha and nyc used their own default | Remove the option if you want the default |
| **`nyc.all` takes effect.** With `nyc.all: true`, files that no test loads count as not covered | Add tests, exclude the files with `nyc.excludes`, adjust the thresholds, or remove the option |
| **`node.opts` takes effect.** Before, only the undocumented `node.options` worked | Check `node.opts` if you have set it. Rename `node.options` to `node.opts`: the old name still works, but is deprecated and will be removed in version 5.0.0 |
| **The environment variable `DRYRUN` is read.** With `DRYRUN=true`, the task succeeds and runs **no tests** | If you set `DRYRUN` for another tool, see [Dry run](docs/options.md#dry-run) |
| **`mocha.bail: false` works with mocha 12.** Before, it stopped after the first failed test | Nothing |
| **Minimum versions:** mocha 7.0.0, nyc 14.0.0 and grunt 1.3.0 | Update older versions |
| **The npm package no longer contains `docs/`** | Read the documentation on GitHub |

The [CHANGELOG](CHANGELOG.md) lists every change.

## content ##

- Usage
  - [Requirements (see 'requirements' below)](#requirements)
  - [Getting started guide (see 'getting started' below)](#getting-started)
  - [Reference of all available options](docs/options.md)
  - [Sourcemap support](docs/sourcemapsupport.md)
  - [Versioning (see 'versioning' below)](#versioning)

- Developers
  - [Testing grunt-nyc-mocha](docs/grunt.md#testing)
  - [Code coverage of tests for grunt-nyc-mocha](docs/grunt.md#one-test-run-with-lint-and-coverage)
  - [Build grunt-nyc-mocha from scratch](docs/grunt.md#the-build-bundles-the-entry-module-with-rollup)
  - [Frameworks used for building and running grunt-nyc-mocha](docs/frameworks.md)
  - [Design decisions and why the project deviates from common practice](docs/design-decisions.md)
  - [Obsidian vault and its plugins](docs/obsidian.md)
  - [Roadmap: goal, planned releases, known limits and ideas](docs/roadmap.md)
  - [API of package grunt-nyc-mocha](docs/api.index.md)

[Changelog](CHANGELOG.md)

## requirements ##

- Node.js \>= 24
- Grunt \>= 1.3.0
- [mocha](https://www.npmjs.com/package/mocha) \>= 7.0.0
- [nyc](https://www.npmjs.com/package/nyc) \>= 14.0.0

Grunt, mocha and nyc are peer dependencies: your project chooses their
versions, and npm installs them if they are missing. The lower bounds above
are the oldest versions this plugin was tested with. Newer versions, also new
major versions, are allowed but not tested; you use them at your own risk. If
a newer version offers an option that this plugin does not know, pass it with
<code>nyc.opts</code>, <code>mocha.opts</code> or, for node, <code>node.opts</code>
(see [options](docs/options.md)): their content is passed on unchanged.

## getting started ##

This guide assumes, that you are familiar with the use of [npm](https://npmjs.com "Homepage of npm") and [grunt](https://gruntjs.com "Homepage of grunt").  
The plugin can be installed by the following command:

<code>npm install grunt-nyc-mocha --save-dev</code>

Once installed, the plugin may be loaded from within your gruntfile.

### task nyc_mocha ###

"nyc_mocha" is a grunt multitask provided by <code>grunt-nyc-mocha</code> and
can hold multiple targets. Each of the targets you may define will spawn
their very own node process.

Multitask configuration generally splits into the following parts:

- [options (tasklevel, inherited by any target)](docs/options.md)
- target (0 to n)
  - any other grunt configuration properties
  - [options (targetlevel, will be merged into tasklevel options)](docs/options.md)

Any target can extend, repeat or overwrite options previously defined by a task.
For doing so, each target can specify its own "options" property. Targetlevel
options will be merged into tasklevel options, overwriting them.

Functions in the options are not supported: the task fails before it runs any
test (see [option values](docs/options.md#option-values)).

If the task fails, Grunt shows the message of the error. To see where the
error occurred, run the task with the Grunt option `--stack`: it prints the
stack trace of the error.

### raw usage of <code>grunt-nyc-mocha</code> ###

```javascript
// extract from Gruntfile.js

module.exports = function( grunt ) {
  grunt.initConfig({
    // among many others ...
    nyc_mocha: {
      options: { /* tasklevel options go here */ },
      target:  {
        src: "./src/test/**/*.spec.js", // test suites to run...
        options: { /* targetlevel options go here */ }
      }
    }
  });

  grunt.loadNpmTasks( "grunt-nyc-mocha" );

  grunt.registerTask( "default", [ "nyc_mocha:target" ]);
}
```

### using <code>grunt-nyc-mocha</code> with <code>load-grunt-config-files</code> and <code>load-grunt-plugin-tasks</code> ###

Install the following packages:  
<code>npm install load-grunt-config-files --save-dev</code>  
<code>npm install load-grunt-plugin-tasks --save-dev</code>

Now you can split Gruntfile.js in multiple configuration files:

```javascript
// extract from (a much cleaner) Gruntfile.js
const path       = require( "node:path" );

const configPath = path.join( process.cwd(), ".config", "grunt" ); // this is where your config files reside
const data       = { /* some properties, that can be passed on */ };

module.exports = function( grunt ) {
  require( "load-grunt-config-files" )( grunt, { configPath, data });
  require( "load-grunt-plugin-tasks" )( grunt );

  grunt.registerTask( "default", [ "nyc_mocha:target" ]);
}
```

```javascript
// extract from nyc_mocha.js (has to be named tasklike!)
module.exports = function ( grunt, options ) {
  return {
    target: {
      src: "./src/test/**/*.spec.js", // run those test files
      options: {
        nyc: {
          coverage: {                                 // report nyc coverage results
            dir:          "dist/coverage",            // ... to folder
            reporter:     [ "html", "text-summary" ]  // ... using reporters
          },
          excludes:       [ "**/*.spec.js" ],         // exclude test files from instrumentation!
          requires:       [ "grunt-nyc-mocha/scripts/sourcemapsupport" ]
        },
        mocha: {
          color:          true                        // force colored output
        }
      }
    }
  }
};
```

## versioning ##

`grunt-nyc-mocha` follows [Semantic Versioning](https://semver.org/).

Its public interface is:

- the grunt multitask `nyc_mocha`, its [options](docs/options.md) and the
  environment variable `DRYRUN` (see [Dry run](docs/options.md#dry-run))
- the script `grunt-nyc-mocha/scripts/sourcemapsupport`
- the supported versions of Node.js (`engines` in `package.json`)

All other modules (`lib/`) are internal, even though the
[API documentation](docs/api.index.md) describes them.

- **Major:** removing or renaming an option, changing the meaning or the
  default of an option, making the task fail where it succeeded before, or
  the other way round, except for a shared environment variable or a bug
  fix (see Minor), removing the script, dropping support for a Node.js
  version or raising the lowest supported version of mocha, nyc or grunt
- **Minor:** new options or features that keep existing configurations
  working; reading an environment variable that all db-developer Grunt
  plugins share, such as `DRYRUN`, although an environment that already
  sets it for another purpose has to change it; bug fixes that restore
  documented behavior but can make a run fail that succeeded by mistake
  before; the CHANGELOG names them
- **Patch:** bug fixes that restore documented behavior, unless they can
  make a passing run fail (see Minor), documentation, internal and build
  changes, updates of `devDependencies`

Breaking changes are announced: before a major release removes or changes a
part of the public interface, a minor release marks it as deprecated, in this
README and in the section "Deprecated" of the [CHANGELOG](CHANGELOG.md).
Issues for a breaking change carry the label `breaking`.

Deprecated at the moment:

- the option `node.options`: use `node.opts`. Version 5.0.0 removes it

[\[TOP\]](#grunt-nyc-mocha) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[CHANGELOG\]](CHANGELOG.md) • [\[LICENSE\]](LICENSE)

<!-- markdownlint-configure-file { "MD033": { "allowed_elements": [ "code" ] } } -->
