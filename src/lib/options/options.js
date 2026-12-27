/**
 *  src/lib/options/options.js: grunt-nyc-mocha
 *
 *  Reads the options of a target, checks their values and adds the defaults.
 *  It is not part of the public interface and may change without notice.
 *
 *  @module grunt-nyc-mocha/options/options
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #50 Check the option handling against the shared option rules
 *  - #77 feat: switch on dryrun with the environment variable DRYRUN
 *  - #86 docs: the versioning rule does not cover environment variables
 *  - #93 fix: the documented option node.opts has no effect, the code reads node.options
 *  - #95 docs: the option quiet is not documented
 *  - #111 feat!: invalid option values make the task fail
 *  - #126 docs: unify the file headers and remove outdated comments
 *  - #147 feat: options that the task does not know are ignored without a message
 *  - #154 docs: the version that removes the option node.options is not named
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

const nodeutil = require( "node:util"  );

const utils    = require( "../utils"   );
const defaults = require( "./defaults" );

/**
 *  The known options of the task and the kinds of their values (#111), see
 *  `KINDS` of `grunt-nyc-mocha/utils`. The sections `mocha`, `node`, `nyc`,
 *  `nyc.coverage` and `nyc.sourcemap` are objects with their own entry.
 *  @ignore
 */
const _SCHEMAS = {
  task:      { cwd:        "string",
               quiet:      "boolean" },
  mocha:     { bail:       "boolean",
               color:      "boolean",
               exec:       "string",
               exit:       "boolean",
               opts:       "strings",
               recursive:  "boolean",
               timeout:    "milliseconds",
               ui:         "string" },
  node:      { exec:       "string",
               options:    "strings",   // deprecated, see "opts" (#93)
               opts:       "strings" },
  nyc:       { all:        "boolean",
               clean:      "boolean",
               excludes:   "strings",
               exec:       "string",
               extensions: "strings",
               includes:   "strings",
               opts:       "strings",
               requires:   "strings",
               temp:       "string" },
  coverage:  { branches:   "percent",
               check:      "boolean",
               dir:        "string",
               functions:  "percent",
               lines:      "percent",
               perfile:    "boolean",
               reporter:   "strings",
               statements: "percent" },
  sourcemap: { create:     "boolean",
               use:        "boolean" }
};

/**
 *  The options that `_SCHEMAS` does not list, because `getTaskOptions` reads them
 *  itself: the sections and `dryrun` (#147).
 *  @ignore
 */
const _OTHERS = {
  task: [ "dryrun", "mocha", "node", "nyc" ],
  nyc:  [ "coverage", "sourcemap" ]
};

/**
 *  Values of the environment variable `DRYRUN` and their meaning (#77).
 *  @ignore
 */
const _DRYRUN_ENV = { "true": true, "false": false };

/**
 *  The start of the message for an invalid value of `DRYRUN` (#77).
 *  @ignore
 */
const _MSG_INVALID_DRYRUN_ENV = `Invalid value for environment variable 'DRYRUN': expected "true" or "false", got`;

/**
 *  The message for the deprecated option `node.options` (#93).
 *  @ignore
 */
const _MSG_NODE_OPTIONS = "The option 'node.options' is deprecated and will be removed in version 5.0.0, use 'node.opts' instead.";

/**
 *  The start and the end of the message for unknown options (#147).
 *  @ignore
 */
const _MSG_UNKNOWN_OPTIONS = "Warning: the task ignores options that it does not know:";
const _MSG_CHECK_OPTIONS   = "Check their spelling and their section.";

/**
 *  Defines and returns the set of options that is passed to task 'nyc_mocha'.
 *
 *  @return {Object}  nyc_mocha default options
 */
module.exports.getOptions = function getOptions() {
  return {
    cwd:    process.cwd(), // working directory for nyc + mocha runs
    dryrun: false,         // dry run - do nothing just print cmd line
    quiet:  false          // suppress the output of nyc + mocha
  };
}

/**
 *  Determines whether the task runs as a dry run (#77). The first of
 *  these that is set applies:
 *
 *  1. the option `dryrun`: `true` or `false`; `null` and `undefined`
 *     count as not set;
 *  2. the environment variable `DRYRUN`: `"true"` or `"false"`; not set
 *     or `""` counts as not set;
 *  3. the default `false`.
 *
 *  `DRYRUN` is read only if the option is not set.
 *
 *  @param   {boolean|null} [value]  The value of the option `dryrun`
 *  @returns {boolean}               `true` for a dry run
 *  @throws  {TypeError}             If `value` is neither `true`, `false`,
 *                                   `null` nor `undefined`, or if the option
 *                                   is not set and `DRYRUN` is neither
 *                                   `"true"`, `"false"` nor `""`. Strings
 *                                   are not accepted as option values.
 */
module.exports.getDryrun = function getDryrun( value ) {
  if ( ! utils.isUnset( value )) {
    if ( ! utils.KINDS.boolean.test( value )) {
         throw utils.invalid( "dryrun", utils.KINDS.boolean.expected, value );
    }
    return value;
  }

  const env = process.env.DRYRUN;
  if (( env === undefined ) || ( env === "" )) { return module.exports.getOptions().dryrun; }
  if ( ! Object.hasOwn( _DRYRUN_ENV, env )) {
       throw new TypeError( `${ _MSG_INVALID_DRYRUN_ENV } ${ nodeutil.inspect( env )}` );
  }
  return _DRYRUN_ENV[ env ];
}

/**
 *  Returns the options that the task does not know, e.g. because of a typing
 *  error (#147). An option that is not set (`undefined`, `null`) is left out.
 *
 *  @param   {Object|false} [taskopts] The options of a target
 *  @returns {string[]}     The paths of the unknown options, e.g. `nyc.include`
 *  @throws  {TypeError}    If `taskopts` or a section, e.g. `nyc`, is set and
 *                          neither a plain object nor `false`
 */
module.exports.getUnknownOptions = function getUnknownOptions( taskopts ) {
  const task  = utils.object( taskopts, "options" );
  const nyc   = utils.object( task.nyc, "nyc"     );
  const names = ( section, prefix, schema, others = [ ]) => {
    const known = [ ...Object.keys( schema ), ...others ];
    return Object.entries( utils.object( section, prefix.slice( 0, -1 )))
                 .filter(([ key, value ]) => ! known.includes( key ) && ! utils.isUnset( value ))
                 .map((   [ key ]        ) => `${ prefix }${ key }` );
  };

  return [
    ...names( task,          "",               _SCHEMAS.task, _OTHERS.task ),
    ...names( task.mocha,    "mocha.",         _SCHEMAS.mocha              ),
    ...names( task.node,     "node.",          _SCHEMAS.node               ),
    ...names( nyc,           "nyc.",           _SCHEMAS.nyc,  _OTHERS.nyc  ),
    ...names( nyc.coverage,  "nyc.coverage.",  _SCHEMAS.coverage           ),
    ...names( nyc.sourcemap, "nyc.sourcemap.", _SCHEMAS.sourcemap          )
  ];
}

/**
 *  Returns the effective options of the current target of 'nyc_mocha':
 *  the defaults, overridden by the valid values of the task.
 *
 *  - The options are copied with `structuredClone` first, so neither the
 *    configuration of the task nor the defaults are changed. A function
 *    anywhere in the options makes the copy fail.
 *  - Not set, `undefined` and `null` apply the default. `false` does so too,
 *    except for an option that is switched on and off (`true`, `false`).
 *  - Unknown options are dropped; one message names all of them (#147), see
 *    `getUnknownOptions()`.
 *  - The deprecated option `node.options` is returned as `node.opts`, unless
 *    that is set as well (#93).
 *  - `dryrun` is resolved by `getDryrun()`: if the option is not set, the
 *    environment variable `DRYRUN` decides (#77).
 *
 *  @param   {grunt.task} task
 *  @param   {grunt}      [grunt] - Logs unknown options and that `node.options`
 *                                  is deprecated;
 *                                  without it, nothing is logged
 *
 *  @return  {Object}       'nyc_mocha' options for grunt task
 *  @throws  {TypeError}    If an option has an invalid value, with the message
 *                          `Invalid value for option '<path>': expected <valid values>, got <value>`,
 *                          or if `task.options()` returns no plain object,
 *                          or if `DRYRUN` has an invalid value (see `getDryrun`)
 *  @throws  {DOMException} `DataCloneError`, if the options hold a function
 */
module.exports.getTaskOptions = function getTaskOptions( task, grunt ) {
  const taskopts = structuredClone( task.options());

  if ( ! utils.isPlainObject( taskopts )) {
       throw new TypeError( "'task.options()' is expected to return a plain object." );
  }

  const mocha     = utils.object( taskopts.mocha, "mocha"         );
  const node      = utils.object( taskopts.node,  "node"          );
  const nyc       = utils.object( taskopts.nyc,   "nyc"           );
  const coverage  = utils.object( nyc.coverage,   "nyc.coverage"  );
  const sourcemap = utils.object( nyc.sourcemap,  "nyc.sourcemap" );

  const options         = utils.take( taskopts, "", module.exports.getOptions(), _SCHEMAS.task );
  options.dryrun        = module.exports.getDryrun( taskopts.dryrun );
  options.mocha         = utils.take( mocha,     "mocha.",         defaults.getMochaOptions(),        _SCHEMAS.mocha     );
  options.node          = utils.take( node,      "node.",          defaults.getNodeOptions(),         _SCHEMAS.node      );
  options.nyc           = utils.take( nyc,       "nyc.",           defaults.getNYCOptions(),          _SCHEMAS.nyc       );
  options.nyc.coverage  = utils.take( coverage,  "nyc.coverage.",  defaults.getNYCCoverageOptions(),  _SCHEMAS.coverage  );
  options.nyc.sourcemap = utils.take( sourcemap, "nyc.sourcemap.", defaults.getNYCSourcemapOptions(), _SCHEMAS.sourcemap );

  if ( options.node.options ) {
       grunt?.log.writeln( _MSG_NODE_OPTIONS );
       options.node.opts = options.node.opts || options.node.options;
  }
  delete options.node.options;

  const unknown = module.exports.getUnknownOptions( taskopts ).map(( name ) => `'${ name }'` );
  if ( unknown.length > 0 ) {
       grunt?.log.writeln( `${ _MSG_UNKNOWN_OPTIONS } ${ unknown.join( ", " )}. ${ _MSG_CHECK_OPTIONS }` );
  }

  return options;
}
