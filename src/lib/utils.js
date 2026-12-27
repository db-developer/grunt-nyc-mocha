/**
 *  src/lib/utils.js: grunt-nyc-mocha
 *
 *  Helper functions of the options and tasks modules: checks of option values,
 *  the paths of nyc and mocha, the raw data of nyc, and the errors of a failed
 *  start or run.
 *  It is not part of the public interface and may change without notice.
 *
 *  @module grunt-nyc-mocha/utils
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #3 Mocha 12 is not found: bin/_mocha no longer exists
 *  - #50 Check the option handling against the shared option rules
 *  - #58 docs: link TAG_NAME in the doc comment of ERROR_MISSING_CALLBACK by name path
 *  - #95 docs: the option quiet is not documented
 *  - #111 feat!: invalid option values make the task fail
 *  - #123 fix: a failed run does not name its cause, and a failed start ends Grunt
 *  - #124 test: check the coverage per file and test the messages for a missing mocha or nyc
 *  - #126 docs: unify the file headers and remove outdated comments
 *  - #155 feat: a run that measures no file meets every coverage threshold without a message
 *  - #168 fix: options of Node.js in mocha.opts have no effect with mocha 11 and earlier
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

const fs       = require( "node:fs"   );
const nodepath = require( "node:path" );
const nodeutil = require( "node:util" );

/**
 *  @constant {string} FUNCTION
 *  @default
 */
const FUNCTION = "function";

/**
 *  A 'tag' that should be replaced by a function or parameter name.
 *  @constant {string} TAG_NAME
 *  @default
 */
const TAG_NAME = "<name>";

/**
 *  A human-readable error message indicating that the `mocha`
 *  package is required but not installed.
 *  @constant {string} ERROR_PEER_DEPENDENCY_MOCHA
 *  @default
 */
const ERROR_PEER_DEPENDENCY_MOCHA = "Mocha peer dependency missing.  Please \"npm install mocha\"";

/**
 *  A human-readable error message indicating that the `nyc`
 *  package is required but not installed.
 * 
 *  @constant {string} ERROR_PEER_DEPENDENCY_NYC
 *  @default
 */
const ERROR_PEER_DEPENDENCY_NYC   = "NYC peer dependency missing.  Please \"npm install nyc\"";

/**
 *  Error message used when a required callback parameter is missing
 *  or not of type `Function`.
 *
 *  The placeholder {@link module:grunt-nyc-mocha/utils~TAG_NAME} is replaced with the logical name
 *  of the option array for which the callback was expected.
 *
 *  @constant {string}
 *  @default
 */
const ERROR_MISSING_CALLBACK      = `Callback for options "${ TAG_NAME }" must be of type ${ FUNCTION }`;

/**
 *  A human-readable log message indicating that the iteration
 *  of an array was skipped.
 * 
 *  @constant {string} MSG_SKIPPING_ARRAY
 *  @default
 */
const MSG_SKIPPING_ARRAY          = "Skipping empty <name> array";

/**
 *  Human-readable error message used when a function argument is expected
 *  to be an Array but a different type was provided.
 * 
 *  @constant {string} MSG_ARRAY_EXPECTED
 *  @default
 */
const MSG_ARRAY_EXPECTED          = "<name> must be an array of strings";

/**
 *  @constant {string} MSG_SPECIFIERS_EXPECTED
 *  @default
 */
const MSG_SPECIFIERS_EXPECTED     = "specifiers must be a non-empty array of strings";

/**
 *  Candidate start scripts of mocha, in the order they are tried:
 *  `bin/mocha.js` (mocha 10 and later), `bin/mocha` (mocha 7 to 9).
 *
 *  `bin/_mocha` (mocha 11 and earlier) is left out on purpose: it ignores
 *  options of Node.js, e.g. `--expose-gc` (#168).
 *
 *  @constant {Array<string>} PATHS_BIN_MOCHA
 *  @default
 */
const PATHS_BIN_MOCHA             = [ "mocha/bin/mocha.js", "mocha/bin/mocha" ];

/**
 *  @constant {string} PATH_BIN_NYC
 *  @default
 */
const PATH_BIN_NYC                = "nyc/bin/nyc";

/**
 *  The kinds of option values (#111): for each kind the valid values, as the
 *  error message names them, and the test for them. `null` and `undefined`
 *  pass no test. `false`, which means "not set" for every kind but
 *  `boolean`, is handled by `take`.
 *
 *  @constant module:grunt-nyc-mocha/utils.KINDS
 *  @type {Object<string, {expected: string, test: Function}>}
 */
module.exports.KINDS = {
  boolean:      { expected: "true or false",
                  test:     ( value ) => typeof value === "boolean" },
  string:       { expected: "a non-empty string or false",
                  test:     ( value ) => ( typeof value === "string" ) && ( value.length > 0 )},
  strings:      { expected: "an array of strings or false",
                  test:     ( value ) => Array.isArray( value ) && value.every(( item ) => typeof item === "string" )},
  percent:      { expected: "a number from 0 to 100 or false",
                  test:     ( value ) => Number.isFinite( value ) && ( value >= 0 ) && ( value <= 100 )},
  milliseconds: { expected: "a number of at least 0 or false",
                  test:     ( value ) => Number.isFinite( value ) && ( value >= 0 )}
};

/**
 *  Returns the error for an invalid option value.
 *
 *  @function module:grunt-nyc-mocha/utils.invalid
 *  @param   {string}    path     The path of the option, e.g. `mocha.color`
 *  @param   {string}    expected The valid values, e.g. `true or false`
 *  @param   {*}         value    The invalid value
 *  @returns {TypeError}          The error with the message
 *                                `Invalid value for option '<path>': expected <expected>, got <value>`;
 *                                `value` is shown as `util.inspect` shows it,
 *                                `null` and `undefined` in `path` and
 *                                `expected` as text
 */
module.exports.invalid = function invalid( path, expected, value ) {
  return new TypeError( `Invalid value for option '${ path }': expected ${ expected }, got ${ nodeutil.inspect( value )}` );
}

/**
 *  Returns whether `value` means "not set" for every kind of option.
 *
 *  @function module:grunt-nyc-mocha/utils.isUnset
 *  @param   {*}       value The value to test
 *  @returns {boolean}       `true` for `undefined` and `null`, `false` for
 *                           anything else
 */
module.exports.isUnset = function isUnset( value ) {
  return ( value === undefined ) || ( value === null );
}

/**
 *  Returns the option object `value`, e.g. the section `nyc`.
 *
 *  @function module:grunt-nyc-mocha/utils.object
 *  @param   {Object|false} [value] The value of the option
 *  @param   {string}       path    The path of the option, named in the error
 *  @returns {Object}               `value` itself if it is a plain object; a new
 *                                  `{ }` if it is `null`, `undefined` or `false`
 *  @throws  {TypeError}            If `value` is anything else (see `invalid`)
 */
module.exports.object = function object( value, path ) {
  if ( module.exports.isUnset( value ) || ( value === false )) { return { }; }
  if ( ! module.exports.isPlainObject( value )) { throw module.exports.invalid( path, "an object or false", value ); }
  return value;
}

/**
 *  Copies the known keys of `schema` from `source` into `defaults`, after
 *  checking their values. `undefined` and `null` keep the default, as does
 *  `false` for every kind but `boolean`. Unknown keys of `source` are
 *  ignored, arrays are copied.
 *
 *  @function module:grunt-nyc-mocha/utils.take
 *  @param   {Object}    source   The options to take the values from
 *  @param   {string}    prefix   Put in front of a key in the error message,
 *                                e.g. `mocha.`; `null` and `undefined` as text
 *  @param   {Object}    defaults The defaults; changed and returned
 *  @param   {Object<string, string>} schema The known keys and their kinds
 *                                (see `KINDS`)
 *  @returns {Object}             `defaults` with the set values of `source`
 *  @throws  {TypeError}          If a value of `source` is invalid for its
 *                                kind (see `invalid`); also if `source` or
 *                                `schema` is `null` or `undefined`, or if
 *                                `defaults` is and a value is set
 */
module.exports.take = function take( source, prefix, defaults, schema ) {
  for ( const [ key, kind ] of Object.entries( schema )) {
    const value = source[ key ];
    if ( module.exports.isUnset( value ) || (( value === false ) && ( kind !== "boolean" ))) { continue; }
    if ( ! module.exports.KINDS[ kind ].test( value )) {
         throw module.exports.invalid( `${ prefix }${ key }`, module.exports.KINDS[ kind ].expected, value );
    }
    defaults[ key ] = Array.isArray( value ) ? [ ...value ] : value;
  }
  return defaults;
}

/**
 *  Iterates over an option array and invokes a callback for each element.
 *
 *  This helper is intended for Grunt task implementations where configuration
 *  properties may optionally contain arrays of items that should be processed
 *  sequentially.
 *
 *  The function validates that `options` is an Array using the internal
 *  `isArray` utility. If validation fails, a `TypeError` is thrown.
 *
 *  If the array is empty, iteration is skipped and a diagnostic message is
 *  written via `grunt.verbose.ok` indicating that the corresponding option
 *  was intentionally ignored.
 *
 *  @function module:grunt-nyc-mocha/utils.forEachOption
 *  @param {Object}   grunt    The active Grunt instance. Only
 *                             `grunt.verbose.ok` is used for optional
 *                             diagnostic output.
 *  @param {*}        options  The value expected to contain the option array.
 *                             Must be an Array.
 *  @param {string}   name     Logical name of the configuration property
 *                             represented by `options`. Used for diagnostics
 *                             and validation messages.
 *  @param {Function} callback Function invoked for each element of `options`.
 *                             Receives the standard `Array.prototype.forEach`
 *                             arguments (`element`, `index`, `array`).
 *
 *  @throws {TypeError} If `options` is not an Array.
 *  @throws {TypeError} If `callback` is not a function.
 */
module.exports.forEachOption = function forEachOption( grunt, options, name, callback ) {
  module.exports.isArray( options, name );

  if ( typeof callback !== FUNCTION ) {
       throw new TypeError( ERROR_MISSING_CALLBACK.replace( TAG_NAME, name ));
  }

  if ( options.length === 0 ) {
       grunt.verbose.ok(MSG_SKIPPING_ARRAY.replace(TAG_NAME, name));
       return;
  }

  options.forEach( callback ); 
}

/**
 *  Resolves and returns the filesystem path to the `mocha` executable.
 *
 *  This utility attempts to locate the Mocha test runner using Node.js
 *  module resolution via `require.resolve`. The resolved path typically
 *  points to the start script located in the `bin` directory of the
 *  installed `mocha` package within the current project's dependency
 *  tree.
 *
 *  The returned path can be used by Grunt tasks or other automation
 *  utilities to spawn or execute Mocha programmatically (for example
 *  when running tests as part of a build pipeline).
 *
 *  The candidates are tried in order: `mocha/bin/mocha.js` (mocha 10 and
 *  later) and `mocha/bin/mocha` (mocha 7 to 9).
 *
 *  If the `mocha` package cannot be resolved, the function throws a
 *  descriptive Error indicating that the required peer dependency
 *  is missing. The original resolution error is preserved and attached
 *  as the `cause` property to aid debugging.
 *
 *  Notes:
 *   - Error handling is intentionally delegated to the calling Grunt
 *     task or higher-level orchestration logic.
 *
 *  @function module:grunt-nyc-mocha/utils.getMochaPath
 *  @param   {function(string): string} [resolve] - Resolves a module specifier;
 *                    defaults to `require.resolve`.
 *
 *  @returns {string} The absolute filesystem path to the resolved Mocha
 *                    executable start script.
 *  @throws  {Error}  Thrown if the `mocha` executable cannot be resolved.
 *                    This usually indicates that the `mocha` package is 
 *                    not installed or not available in the current module
 *                    resolution context.
 *
 */
module.exports.getMochaPath = function getMochaPath( resolve ) {
  try { return module.exports.resolveFirst( PATHS_BIN_MOCHA, resolve )}
  catch( error ) {
    throw new Error( ERROR_PEER_DEPENDENCY_MOCHA, { cause: error });
  }
}

/**
 *  Resolves a list of module specifiers in order and returns the path of
 *  the first one that can be resolved.
 *
 *  Used to locate start scripts whose location differs between versions
 *  of a package (e.g. `mocha/bin/mocha.js` vs. `mocha/bin/mocha`).
 *
 *  @example
 *    resolveFirst([ "mocha/bin/mocha.js", "mocha/bin/mocha" ])
 *    // => ".../node_modules/mocha/bin/mocha" (mocha 7 to 9)
 *
 *  @function module:grunt-nyc-mocha/utils.resolveFirst
 *  @param   {Array<string>} specifiers - Module specifiers, tried in order.
 *  @param   {Function}      [resolve]  - Resolver with the signature of
 *                                        `require.resolve`; defaults to
 *                                        `require.resolve` if `null` or
 *                                        `undefined`.
 *  @returns {string} The resolved path of the first resolvable specifier.
 *  @throws  {TypeError} If `specifiers` is not a non-empty array.
 *  @throws  {Error}     The resolution error of the last specifier, if no
 *                       specifier can be resolved.
 */
module.exports.resolveFirst = function resolveFirst( specifiers, resolve ) {
  if (( ! Array.isArray( specifiers )) || ( specifiers.length === 0 )) {
       throw new TypeError( MSG_SPECIFIERS_EXPECTED );
  }
  const resolver = resolve ?? require.resolve;

  let lasterror;
  for ( const specifier of specifiers ) {
    try { return resolver( specifier ); }
    catch( error ) { lasterror = error; }
  }
  throw lasterror;
}

/**
 *  Resolves and returns the filesystem path to the `nyc` executable.
 *
 *  This helper attempts to locate the `nyc` binary using Node.js module
 *  resolution (`require.resolve`). The resolved path typically points to
 *  the start script located in the `nyc` package's `bin` directory within
 *  the current project's dependency tree.
 *
 *  The function is intended for use by Grunt tasks or internal utilities
 *  that need to programmatically invoke `nyc` (for example, when spawning
 *  coverage processes or delegating test execution with instrumentation).
 *
 *  If the `nyc` package cannot be resolved, the function throws an Error
 *  indicating that the required peer dependency is missing. The original
 *  resolution error is attached as the `cause` property to preserve the
 *  underlying diagnostic information.
 *
 *  Note:
 *   - Error handling is intentionally delegated to the calling Grunt
 *     task or higher-level orchestration logic.
 *
 *  @function module:grunt-nyc-mocha/utils.getNYCPath
 *  @param   {function(string): string} [resolve] - Resolves a module specifier;
 *                    defaults to `require.resolve`.
 *  @returns {string} The absolute filesystem path to the resolved `nyc`
 *                    executable start script.
 *  @throws  {Error}  Thrown if the `nyc` executable cannot be resolved.
 *                    This typically indicates that the `nyc` package is 
 *                    not installed or not accessible from the current 
 *                    module resolution context.
 * 
 */
module.exports.getNYCPath = function getNYCPath( resolve ) {
  try { return module.exports.resolveFirst([ PATH_BIN_NYC ], resolve )}
  catch( error ) {
    throw new Error( ERROR_PEER_DEPENDENCY_NYC, { cause: error });
  }
}

/**
 *  Validates that the provided value is an Array.
 *
 *  If the value is an Array, the function returns `true`. Otherwise, a
 *  `TypeError` is thrown with a descriptive message indicating which
 *  parameter failed validation.
 *
 *  Error handling is intentionally delegated to the calling Grunt task
 *  or higher-level control flow.
 *
 *  @function module:grunt-nyc-mocha/utils.isArray
 *  @param   {*}        value - The value to validate.
 *  @param   {string}   name  - The logical name of the parameter being 
 *                              validated. This value is inserted into
 *                              the error message to improve diagnostics.
 *  @returns {boolean} Returns `true` if `value` is an Array.
 *  @throws  {TypeError} Thrown if `value` is not an Array.
 */
module.exports.isArray = function isArray( value, name ) {
  if ( Array.isArray( value )) { return true }
  else throw new TypeError( MSG_ARRAY_EXPECTED.replace( TAG_NAME, name ));
}

/**
 *  Determines whether the given value is a plain object literal.
 *
 *  This function strictly detects plain object literals (e.g. `{ ... }`).
 *  It excludes arrays, dates, maps, sets, class instances, buffers,
 *  and all other non-plain object types.
 *
 *  ⚠ Objects created via `Object.create(null)` are NOT considered plain
 *  objects by this implementation because their prototype is `null`.
 * 
 *  Note: 
 *   - Because the code relies on constructs like 'a || {}',
 *     handling objects created with 'Object.create(null)' is not required.
 *
 *  @example
 *    isPlainObject({})                  // true
 *    isPlainObject(Object.create(null)) // false
 *    isPlainObject([])                  // false
 *    isPlainObject(new Date())          // false
 * 
 *  @function module:grunt-nyc-mocha/utils.isPlainObject
 *  @param    {*} value - The value to test.
 *  @returns  {boolean} Returns `true` if `value` is a non-null object whose
 *                      prototype is exactly `Object.prototype`; otherwise `false`.
 */
module.exports.isPlainObject = function isPlainObject( value ) {
  if ( typeof value !== "object" || value === null ) {
       return false;
  }
  else return Object.getPrototypeOf( value ) === Object.prototype;
}

/**
 *  Returns the error to report if the start of a process failed (#123).
 *
 *  Node.js reports a missing working directory as ENOENT of the command, not
 *  of the directory. If `cwd` is the reason, the returned error names it and
 *  keeps the original error in `cause`; any other error is returned unchanged.
 *
 *  @function module:grunt-nyc-mocha/utils.toSpawnError
 *  @param   {Error}  error The error of the start
 *  @param   {string} [cwd] The working directory of the process
 *  @returns {Error}        A new error if `error` comes from the operating
 *                          system (`syscall`) and `cwd` does not exist or is
 *                          no directory; otherwise `error`
 *  @throws  {TypeError}    If `error` is `null` or `undefined`
 */
module.exports.toSpawnError = function toSpawnError( error, cwd ) {
  if (( ! error.syscall ) || ( typeof cwd !== "string" )) { return error; }
  if ( ! fs.existsSync( cwd )) {
       return new Error( `cwd: '${ cwd }' does not exist`, { cause: error });
  }
  if ( ! fs.statSync( cwd ).isDirectory()) {
       return new Error( `cwd: '${ cwd }' is not a directory`, { cause: error });
  }
  return error;
}

/**
 *  Returns the error to report if nyc and mocha were started, but failed (#123).
 *
 *  The message of Grunt is the captured output of stderr, which is always
 *  empty here: the task runs with `stdio: "inherit"` or `"ignore"`. The
 *  returned error names the command and the exit code or the signal that
 *  ended the process, and keeps the original error in `cause`. The arguments
 *  of the command are left out on purpose; `grunt --verbose` prints them.
 *
 *  @function module:grunt-nyc-mocha/utils.toExitError
 *  @param   {Error}  error   The error of Grunt
 *  @param   {Object} [child] The child process that `grunt.util.spawn` returned
 *  @returns {Error}          A new error; `error` unchanged without `child`
 *                            (Grunt did not find the command)
 */
module.exports.toExitError = function toExitError( error, child ) {
  if ( ! child ) { return error; }
  const reason = child.signalCode ? `was ended by signal ${ child.signalCode }`
                                  : `failed with exit code ${ child.exitCode }`;
  return new Error( `'nyc mocha' ${ reason }`, { cause: error });
}

/**
 *  The raw data that nyc writes for a process in which it measured no file (#155).
 *
 *  @ignore
 */
const _NO_COVERAGE = "{}";

/**
 *  Determines from the raw data of nyc whether a run measured no file (#155).
 *  nyc writes one `.json` file per process, and `{}` if it measured nothing.
 *
 *  The function answers `true` only if it is sure. Data of an earlier run counts
 *  as measured, because nyc reports it together with that of the current run.
 *
 *  @param   {string}  dir   The folder for the raw data of nyc
 *  @param   {number}  since The start of the run in milliseconds, see `Date.now()`
 *  @returns {boolean}       `true` if nyc wrote data since the start and no file in
 *                           the folder holds coverage; `false` if one does, if there
 *                           is no new file, if the folder cannot be read, or if a
 *                           parameter is missing
 */
module.exports.isUnmeasured = function isUnmeasured( dir, since ) {
  let stats;
  try {
    stats = fs.readdirSync( dir, { withFileTypes: true })
              .filter(( entry ) => entry.isFile() && entry.name.endsWith( ".json" ))
              .map((    entry ) => fs.statSync( nodepath.join( dir, entry.name )));
  }
  catch { return false; } // nothing is known, e.g. nyc uses another folder

  return stats.some((  stat ) => stat.mtimeMs >= ( since ?? Infinity )) &&
         stats.every(( stat ) => stat.size === _NO_COVERAGE.length );
}
