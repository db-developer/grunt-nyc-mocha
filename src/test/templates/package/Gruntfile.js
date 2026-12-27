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

module.exports = function( grunt ) {
  grunt.initConfig({
    nyc_mocha: {
      covered:  { src: "src/test/**/*.spec.js", options: { nyc: { includes, coverage: check }}},
      untested: { src: "src/test/**/*.spec.js", options: { nyc: { includes, coverage: check, all: true }}},
      failing:  { src: "failing/*.spec.js",     options: { nyc: { includes, coverage: { reporter }}}},
      nocwd:    { src: "src/test/**/*.spec.js", options: { cwd: "does-not-exist" }},
      invalid:  { src: "src/test/**/*.spec.js", options: { mocha: { color: "false" }}}
    }
  });
  grunt.loadNpmTasks( "grunt-nyc-mocha" );
};
