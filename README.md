# grunt-nyc-mocha #

grunt task for running tests and coverage, based on nyc and mocha.

[![npm version](https://img.shields.io/npm/v/grunt-nyc-mocha?color=blue)](https://www.npmjs.com/package/grunt-nyc-mocha)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![jsdoc](https://img.shields.io/static/v1?label=jsdoc&message=%20api%20&color=blue)](https://jsdoc.app/)
[![Built with Grunt](https://cdn.gruntjs.com/builtwith.svg)](https://gruntjs.com/)
![Build & Test](https://github.com/db-developer/grunt-nyc-mocha/actions/workflows/ci.yml/badge.svg)
[![codecov](https://codecov.io/gh/db-developer/grunt-nyc-mocha/branch/master/graph/badge.svg)](https://codecov.io/gh/db-developer/grunt-nyc-mocha)

[\[BOTTOM\]](#versioning) • [\[AGENTS\]](AGENTS.md) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[CHANGELOG\]](CHANGELOG.md) • [\[LICENSE\]](LICENSE)

## content ##

- Usage
  - [Getting started guide (see 'getting started' below)](#getting-started)
  - [Reference of all available options](docs/options.md)
  - [Sourcemap support](docs/sourcemapsupport.md)
  - [Versioning (see 'versioning' below)](#versioning)

- Developers
  - [Testing grunt-nyc-mocha](docs/grunt.md#testing)
  - [Code coverage of tests for grunt-nyc-mocha](docs/grunt.md#code-coverage)
  - [Build grunt-nyc-mocha from scratch](docs/grunt.md#building)
  - [Frameworks used for building and running grunt-nyc-mocha](docs/frameworks.md)
  - [Obsidian vault and its plugins](docs/obsidian.md)
  - [API of package grunt-nyc-mocha](docs/api.index.md)

[Changelog](CHANGELOG.md)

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

### raw usage of <code>grunt-nyc-mocha</code> ###

```javascript
// extract from Gruntfile.js

module.exports = function( grunt ) {
  grunt.initConfig({
    // among many others ...
    nyc_mocha:{
      options: { /*tasklevel options go here*/ }
      target:  {
        src: "./src/test/**/*.spec.js", // test suites to run...
        options: { /* targetlevel options go here */ }
      }
    }
  });

  grunt.loadNpmTasks( "nyc_mocha" );

  grunt.registerTask( "default", [ "nyc_mocha:target" ]);
}
```

### using <code>grunt-nyc-mocha</code> with <code>load-grunt-config</code> and <code>load-grunt-tasks</code> ###

Install the following packages:  
<code>npm install load-grunt-config --save-dev</code>  
<code>npm install load-grunt-tasks  --save-dev</code>

Now you can split Gruntfile.js in multiple configuration files:

```javascript
// extract from (a much cleaner) Gruntfile.js
const configPath = ...? // this is where your config files reside
const data       = { /* some properties, that can be passed on */ };

module.exports = function( grunt ) {
  require( "load-grunt-config" )( grunt, { configPath, data });
  require( "load-grunt-tasks"  )( grunt );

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

- the grunt multitask `nyc_mocha` and its [options](docs/options.md)
- the script `grunt-nyc-mocha/scripts/sourcemapsupport`
- the supported versions of Node.js (`engines` in `package.json`)

All other modules (`lib/`) are internal, even though the
[API documentation](docs/api.index.md) describes them.

- **Major:** removing or renaming an option, changing the meaning or the
  default of an option, removing the script, dropping support for a
  Node.js version or requiring a newer major version of mocha or nyc
- **Minor:** new options or features that keep existing configurations
  working
- **Patch:** bug fixes that restore documented behavior, documentation,
  internal and build changes, updates of `devDependencies`

[\[TOP\]](#grunt-nyc-mocha) • [\[AGENTS\]](AGENTS.md) • [\[AI\]](AI.md) • [\[API\]](docs/api.index.md) • [\[CHANGELOG\]](CHANGELOG.md) • [\[LICENSE\]](LICENSE)

<!-- markdownlint-configure-file { "MD033": { "allowed_elements": [ "code" ] } } -->
