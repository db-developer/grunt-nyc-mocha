/**
 *  src/tasks/tasks.js: grunt-nyc-mocha
 *
 *  Public interface: the Grunt entry point, loaded by `grunt.loadNpmTasks()`.
 *  It passes the registration of the task on to `lib/`.
 *
 *  @module tasks/tasks
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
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

const lib = require( "../lib" );

/**
 *  Grunt plugin initialization function.
 *
 *  This function represents the official entry point required by
 *  the Grunt plugin loading mechanism. When the plugin is loaded,
 *  Grunt calls this function and passes the active `grunt` 
 *  instance.
 *
 *  @function
 *  @param   {grunt}  grunt - The active Grunt runtime instance 
 *                            provided by the Grunt CLI.
 *  @returns {void}
 */
module.exports = function( grunt ) {
  lib.registerMultiTask( grunt );
};
