/**
 *  src/lib/options/index.js: grunt-nyc-mocha
 *
 *  Interface of the options modules: turns the options of a target into the
 *  arguments for node, nyc and mocha.
 *  It is not part of the public interface and may change without notice.
 *
 *  @module grunt-nyc-mocha/options
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #93 fix: the documented option node.opts has no effect, the code reads node.options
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

const STRINGS = require( "./strings" );
const builder = require( "./builder" );
const options = require( "./options" );

/**
 *  Convert grunt task specific options for 'nyc_mocha' to an array of
 *  arguments, which will be used for calling nyc and mocha.
 *
 *  @function module:grunt-nyc-mocha/options.toArgs
 *  @param    {grunt}                   grunt
 *  @param    {grunt.task}              task
 *  @returns  {{ args: string[], opts: object }} The arguments and the options of the run
 *  @throws   {Error} If `grunt` or `task` is missing
 */
module.exports.toArgs = function toArgs( grunt, task ) {
  if ( ! task ) { throw new Error( STRINGS.ERROR_MSG_MISSING_TASK_I )}
  else return builder.toArgsImpl( grunt, task, options.getTaskOptions( task, grunt ));
}
