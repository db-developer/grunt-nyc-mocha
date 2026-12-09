/**
 *	tasks/tasks.js: tasks/tasks
 *
 *  Public Grunt task entry point of the grunt-nyc-mocha package.
 *
 *  This module exposes the Grunt plugin interface and delegates the
 *  registration of the actual task implementation to the internal
 *  library layer located in `../lib`.
 *
 *  Architectural role:
 *    - Serves as the official Grunt loading entry point.
 *    - Keeps the Grunt-facing API surface minimal.
 *    - Delegates task registration and implementation details to 
 *      the internal library in order to keep the tasks directory
 *      thin.
 *
 *  The module is loaded by Grunt when the plugin is initialized
 *  (e.g. via `grunt.loadNpmTasks()` or an equivalent mechanism).
 * 
 *  @module tasks/tasks
 *
 *//*
 *  © 2026, db-developer.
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
