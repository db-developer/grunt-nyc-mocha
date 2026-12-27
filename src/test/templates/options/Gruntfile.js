/**
 *  src/test/templates/options/Gruntfile.js: grunt-nyc-mocha
 *
 *  Gruntfile of the project that runs the example of docs/options.md (see
 *  src/test/package/90.01.package.spec.js). The project lies below the empty
 *  project of the task "test_package" and uses the plugin installed there.
 *
 *//*
 *  Issues:
 *  - #138 docs: the example in docs/options.md misses its own coverage thresholds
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

module.exports = function( grunt ) {
  grunt.initConfig({
    nyc_mocha: require( "./.config/grunt/nyc_mocha.js" )( grunt, { })
  });
  grunt.loadTasks( "../node_modules/grunt-nyc-mocha/tasks" );
};
