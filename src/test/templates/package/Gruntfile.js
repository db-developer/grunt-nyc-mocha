/**
 *  src/test/templates/package/Gruntfile.js: grunt-nyc-mocha
 *
 *  Gruntfile of the empty project that the task "test_package" installs the
 *  packed plugin into (see src/test/package/90.01.package.spec.js).
 *
 *//*
 *  Issues:
 *  - #74 ci: test the packed plugin with the current and the lowest peer dependencies (test_package)
 *  - #123 fix: a failed run does not name its cause, and a failed start ends Grunt
 *  - #125 test: correct test titles, replace the async hooks and run the README examples
 *  - #126 docs: unify the file headers and remove outdated comments
 *  - #137 fix: with cwd, nyc measures no files or mocha finds no test files
 *  - #140 feat: src without a matching file runs the default tests of mocha
 *  - #147 feat: options that the task does not know are ignored without a message
 *  - #153 feat: a single pattern in src that matches no file goes unnoticed
 *  - #155 feat: a run that measures no file meets every coverage threshold without a message
 *  - #168 fix: options of Node.js in mocha.opts have no effect with mocha 11 and earlier
 *  - #169 fix: with cwd, the ignore patterns of mocha have no effect
 *  - #170 fix: node.exec does not apply to the tests
 *  - #171 fix: with nyc.all, nyc reads options of mocha as its own
 *  - #176 docs: that nyc does not measure imported ES modules is not documented
 *
 *  © 2019 - 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
"use strict";

// only src/lib/ is measured, not run.js or the Gruntfile; no test loads
// src/lib/untested.js, so it counts only with 'nyc.all' (target 'untested')
const includes = [ "src/lib/**/*.js" ];
const reporter = [ "text-summary" ];
const check    = { check: true, lines: 100, reporter };

// a typing error: no file matches, so nyc measures none
const mistyped = [ "scr/lib/**/*.js" ];

// the sub-project, whose test covers one of two functions; its directory is
// given relative to this one. 'subcheck' finds the test with an absolute
// pattern, so that only the coverage depends on 'cwd'
const subcwd   = "packages/a";
const subtests = `${ subcwd }/test/*.spec.js`;
const absolute = `${ __dirname.replaceAll( "\\", "/" ) }/${ subtests }`;
const subcheck = { check: true, functions: 100, reporter };

// options that nyc knows as well: it must not read them (#171)
const dot      = { opts: [ "--reporter", "dot" ]};
const exclude  = { opts: [ "--exclude", "src/lib/untested.js" ]};

// tests in test/slow/ of the sub-projects fail; mocha has to leave them out,
// by '--ignore' for packages/a, by .mocharc.json for packages/b
const otherwd  = "packages/b";
const ignore   = [ "--ignore", "test/slow/**" ];

// a copy of the Node.js that runs the test, see 90.01.package.spec.js
const mynode   = `${ __dirname }/nodeexec/mynode${ process.platform === "win32" ? ".exe" : "" }`;

module.exports = function( grunt ) {
  grunt.initConfig({
    nyc_mocha: {
      covered:  { src: "src/test/**/*.spec.js", options: { nyc: { includes, coverage: check }}},
      untested: { src: "src/test/**/*.spec.js", options: { nyc: { includes, coverage: check, all: true }}},
      alldot:   { src: "src/test/**/*.spec.js", options: { nyc: { includes, coverage: { reporter }, all: true }, mocha: dot }},
      allexcl:  { src: "src/test/**/*.spec.js", options: { nyc: { includes, coverage: check, all: true }, mocha: exclude }},
      failing:  { src: "failing/*.spec.js",     options: { nyc: { includes, coverage: { reporter }}}},
      nocwd:    { src: "src/test/**/*.spec.js", options: { cwd: "does-not-exist" }},
      subtests: { src: subtests,                options: { cwd: subcwd, nyc: { includes, coverage: { reporter }}}},
      subcheck: { src: absolute,                options: { cwd: subcwd, nyc: { includes, coverage: subcheck }}},
      subignore: { src: `${ subcwd }/test/**/*.spec.js`,  options: { cwd: subcwd,  nyc: { coverage: { reporter }}, mocha: { opts: ignore }}},
      subconfig: { src: `${ otherwd }/test/**/*.spec.js`, options: { cwd: otherwd, nyc: { coverage: { reporter }}}},
      subdash:  { src: `${ otherwd }/*.spec.js`, options: { cwd: otherwd, nyc: { coverage: { reporter }}}},
      nomatch:  { src: "nomatch/*.spec.js",     options: { nyc: { coverage: { reporter }}}},
      partly:   { src: [ "src/test/**/*.spec.js", "nomatch/*.spec.js" ], options: { nyc: { coverage: { reporter }}}},
      nosrc:    {                               options: { nyc: { coverage: { reporter }}}},
      nofile:   { src: "src/test/**/*.spec.js", options: { nyc: { includes: mistyped, coverage: check }}},
      esmodule: { src: "esm/*.spec.js",         options: { nyc: { includes: [ "esm/*.mjs" ], extensions: [ ".mjs" ], coverage: check }}},
      nocheck:  { src: "src/test/**/*.spec.js", options: { nyc: { includes: mistyped, coverage: { reporter }}}},
      unknown:  { src: "src/test/**/*.spec.js", options: { nyc: { include: includes, coverage: { reporter, line: 100 }}}},
      nodeflag: { src: "nodeflag/*.spec.js",    options: { nyc: { includes, coverage: { reporter }}, mocha: { opts: [ "--expose-gc" ]}}},
      nodeexec: { src: "nodeexec/*.spec.js",    options: { nyc: { includes, coverage: { reporter }}, node: { exec: mynode }}},
      invalid:  { src: "src/test/**/*.spec.js", options: { mocha: { color: "false" }}}
    }
  });
  grunt.loadNpmTasks( "grunt-nyc-mocha" );
};
