/**
 *  Gruntfile of the empty project that the task "test_package" installs the
 *  packed plugin into (see src/test/package/90.01.package.spec.js).
 *
 *  The target 'target' is the example of the README.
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
      target: {
        src: "./src/test/**/*.spec.js",
        options: {
          nyc: {
            coverage: {
              dir:        "dist/coverage",
              reporter:   [ "html", "text-summary" ]
            },
            excludes:     [ "**/*.spec.js" ],
            requires:     [ "grunt-nyc-mocha/scripts/sourcemapsupport" ]
          },
          mocha: {
            color:        true
          }
        }
      },
      covered:  { src: "src/test/**/*.spec.js", options: { nyc: { includes, coverage: check }}},
      untested: { src: "src/test/**/*.spec.js", options: { nyc: { includes, coverage: check, all: true }}},
      failing:  { src: "failing/*.spec.js",     options: { nyc: { includes, coverage: { reporter }}}},
      nocwd:    { src: "src/test/**/*.spec.js", options: { cwd: "does-not-exist" }},
      invalid:  { src: "src/test/**/*.spec.js", options: { mocha: { color: "false" }}}
    }
  });
  grunt.loadNpmTasks( "grunt-nyc-mocha" );
};
