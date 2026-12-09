/**
 *	lib/index.js: grunt-nyc-mocha
 *
 *  Public API of the grunt-nyc-mocha package.
 * 
 *  Consumers MUST depend on this module path 
 *  instead of internal implementation files.
 *
 *  The underlying implementation is intentionally 
 *  encapsulated and may change without notice.
 *
 *  @module grunt-nyc-mocha
 *
 *//*
 *  © 2026, db-developer.
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
"use strict";

const constants = require( "./constants" );
const tasks     = require( "./tasks"     );

/**
 *  Error message used when the Grunt instance is missing.
 *  @constant {string} MSG_GRUNT_EXPECTED
 *  @default
 */
const MSG_GRUNT_EXPECTED = "createTaskFunction: missing parameter 'grunt'";

/**
 *  Creates the function Grunt calls when the `nyc_mocha` task runs.
 *
 *  Grunt ignores a Promise returned by a task function. The created
 *  function therefore marks itself as asynchronous with `this.async()`
 *  and finishes the task only after `run` has settled: with `done()` if
 *  it resolves, with `done( false )` after logging the error if it rejects.
 *
 *  @function module:grunt-nyc-mocha.createTaskFunction
 *  @param    {grunt}    grunt - The Grunt instance passed to `run`.
 *  @param    {Function} [run] - Runs the task and returns a Promise;
 *                               defaults to `tasks.runTask`.
 *  @returns  {Function} The task function; Grunt calls it with the task as `this`.
 *  @throws   {TypeError} If `grunt` is missing.
 */
module.exports.createTaskFunction = function createTaskFunction( grunt, run ) {
  if ( ! grunt ) { throw new TypeError( MSG_GRUNT_EXPECTED ); }
  const runner = run ?? tasks.runTask;
  return function taskFunction() {
    const task = this;
    const done = task.async();
    runner( grunt, task ).then((       ) => { done(); },
                               ( error ) => { grunt.log.error( error ); done( false ); });
  };
}

/**
 *  Registers the `nyc_mocha` Grunt multi task.
 *
 *  Attaches a multitask to the provided Grunt instance using the
 *  configured task name and description from the constants module.
 *  The task function comes from `createTaskFunction`: it delegates to
 *  `tasks.runTask` and lets Grunt wait until the run has finished.
 *
 *  @function module:grunt-nyc-mocha.registerMultiTask
 *  @param    {grunt} grunt - The Grunt instance used to register the multitask.
 *  @returns  {void}
 */
module.exports.registerMultiTask = function registerMultiTask( grunt ) {
  grunt.registerMultiTask( constants.TASKNAME, constants.TASKDESCRIPTION,
                           module.exports.createTaskFunction( grunt ));
}