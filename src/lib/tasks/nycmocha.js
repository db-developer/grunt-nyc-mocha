/**
 *  src/lib/tasks/nycmocha.js: grunt-nyc-mocha
 *
 *  Runs the task `nyc_mocha`: starts node with nyc and mocha.
 *  It is not part of the public interface and may change without notice.
 *
 *  @module grunt-nyc-mocha/tasks/nycmocha
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #123 fix: a failed run does not name its cause, and a failed start ends Grunt
 *  - #126 docs: unify the file headers and remove outdated comments
 *  - #155 feat: a run that measures no file meets every coverage threshold without a message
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

const nodepath = require( "node:path"  );
const options  = require( "../options" );
const utils    = require( "../utils"   );

/**
 *  @constant {string}
 *  @default
 *  @ignore
 */
const FNCTNAME = "execute";

/**
 *  @constant {string}
 *  @default
 *  @ignore
 */
const MISSINGPROPERTY = "Missing property";

/**
 *  The folder for the raw data of nyc if `nyc.temp` is not set (#155).
 *
 *  @ignore
 */
const _DEFAULT_TEMP_DIR = ".nyc_output";

/**
 *  The message for a run that measured no file (#155).
 *
 *  @ignore
 */
const _MSG_UNMEASURED = "Warning: nyc measured no file, so every threshold in 'nyc.coverage' counts as met. "
                      + "Check 'nyc.includes', 'nyc.excludes' and 'cwd', and whether the tests load the files to measure. "
                      + "nyc does not measure ES modules that are loaded with 'import'.";

/**
 *  Returns normalized messages about missing properties.
 * 
 *  @example
 *    getMissingMessage( "obj.args" )          // => "execute: Missing property 'obj.args'."
 *    getMissingMessage( "obj.opts" )          // => "execute: Missing property 'obj.opts'."
 *    getMissingMessage( "options.cwd" )       // => "execute: Missing property 'options.cwd'."
 *    getMissingMessage( "options.node.exec" ) // => "execute: Missing property 'options.node.exec'."
 * 
 *  @param   {string} propertyname - Name or description of a property
 *  @returns {string} normalized messages about a missing property.
 */
module.exports.getMissingMessage = function getMissingMessage( propertyname ) {
  return `${ FNCTNAME }: ${ MISSINGPROPERTY } '${ propertyname }'.`;
}

/**
 *  Return a promise for executing
 *    'node --[node opts] nyc --[nyc opts] mocha --[mocha opts]'
 *
 *  @param  {grunt}       grunt the runtime 'instance' of grunt.
 *  @param  {grunt.task}  task  the current task
 *  @param  {Object}      obj wrapper for options and arguments.
 */
module.exports.execute = async function execute( grunt, task, obj ) {
  let args;
  if ( ! obj?.args ) {
       throw new Error( module.exports.getMissingMessage( "obj.args" ));
  }
  else args = obj.args;

  let options;
  if ( ! obj?.opts ) {
       throw new Error( module.exports.getMissingMessage( "obj.opts" ));
  }
  else  options = obj.opts;

  const env = process.env;

  let   cwd;
  if ( ! options.cwd ) {
       throw new Error( module.exports.getMissingMessage( "options.cwd" ));
  }
  else cwd = options.cwd;

  let   stdio = options.quiet ? "ignore" : "inherit";
  const opts  = { env, cwd, stdio };

  let   cmd;
  if ( ! options.node.exec ) {
       throw new Error( module.exports.getMissingMessage( "options.node.exec" ));
  }
  else cmd = options.node.exec;

  const logmsg = `Will execute (stdio: '${ stdio }'): ${ cmd } ${ args.join( " " )}`;

  if ( options.dryrun ) {
       grunt.log.ok( logmsg );
       return obj;
  }
  else {
       grunt.verbose.ok( logmsg );
       return module.exports.spawn( grunt, task, obj, cmd, args, opts );
  }
}

/**
 *  Promisification of grunts spawn functionality.
 *
 *  @param   {grunt}         grunt  The Grunt runtime
 *  @param   {grunt.task}    task   The current Grunt task
 *  @param   {Object}        obj    Wrapper for options and arguments; gets the
 *                                  result of Grunt in `result`
 *  @param   {string}        cmd    The executable to run
 *  @param   {Array<string>} args   The arguments of the executable
 *  @param   {Object}        [opts] Options of the process (`cwd`, `env`, `stdio`)
 *  @returns {Promise<Object>}      Resolves with `obj`; rejects with an Error if
 *                                  the process cannot be started or fails. The
 *                                  message names `cwd` if it does not exist or is
 *                                  not a directory, and the exit code or the
 *                                  signal if the run fails (#123)
 */
module.exports.spawn = function spawn( grunt, task, obj, cmd, args, opts ) {
  return new Promise(( resolve, reject ) => {
    const fail = ( error ) => { reject( utils.toSpawnError( error, opts?.cwd )); };
    let   child; // stays undefined if Grunt calls back before 'spawn' returns
    try {
      child = grunt.util.spawn({ cmd, args, opts }, ( error, result ) => {
        if ( ! error ) {
             obj.result = result;
             resolve( obj );
        }
        else reject( utils.toExitError( error, child ));
      });
      // Grunt does not handle this event; there is no child if it did not find the command
      child?.on( "error", fail );
    }
    catch( error ) { fail( error ); }
  });
}

/**
 *  Logs a warning if the coverage is checked but nyc measured no file: it then
 *  counts every threshold as met (#155). Call it after a successful run. The
 *  result of the task does not change.
 *
 *  It logs nothing without `nyc.coverage.check`, in a dry run, if the raw data
 *  of nyc cannot be found, and if a parameter is missing.
 *
 *  @param   {grunt}  grunt - The Grunt runtime
 *  @param   {Object} opts  - The options of the run (`cwd`, `dryrun`, `nyc`)
 *  @param   {number} since - The start of the run, see `Date.now()`
 *  @returns {void}
 */
module.exports.warnUnmeasured = function warnUnmeasured( grunt, opts, since ) {
  if ( ! opts?.nyc.coverage.check || opts.dryrun ) { return; }

  const dir = nodepath.resolve( opts.cwd, opts.nyc.temp || _DEFAULT_TEMP_DIR );
  if ( utils.isUnmeasured( dir, since )) {
       grunt?.log.writeln( _MSG_UNMEASURED );
  }
}

/**
 *  Run the nyc mocha task. After a successful run it checks whether nyc
 *  measured a file, see `warnUnmeasured` (#155).
 *
 *  @return {Promise} ... required by callee to terminate async call (on "then")
 */
module.exports.runTask = async function runTask( grunt, task ) {
  const obj    = options.toArgs( grunt, task ); // prepare args for test runs ...
  const since  = Date.now();
  const result = await module.exports.execute( grunt, task, obj );
  module.exports.warnUnmeasured( grunt, obj.opts, since );
  return result;
}
