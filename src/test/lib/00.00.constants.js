/**
 *  src/test/lib/00.00.constants.js: grunt-nyc-mocha
 *
 *  Shared helper of the tests: registers a task `nyc_mocha` of its own, runs it
 *  with the test configuration and provides Grunt and the task object (env).
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #90 test: error message names the wrong file in 00.00.constants.js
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

const grunt = require( "grunt" );

const promise = new Promise(( resolve, reject ) => {
  const name     = "nyc_mocha";

  // note: this requires a "nyc_mocha.js" file in .config/grunt (see Gruntfile.js)
  grunt.task.registerMultiTask( name, "Test 'nyc_mocha' stuff", function() {
    const task = this;
    resolve({ name, grunt, task });
  });

  // run registered task using current Gruntfile.js
  // FUTURE: find a way to pass in some other config
  grunt.tasks([ name ], undefined, () => {});
});

module.exports.env = promise.catch(( error ) => { grunt.fail.warn( "custom error in 00.00.constants.js" )});
