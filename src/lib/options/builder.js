/**
 *  src/lib/options/builder.js: grunt-nyc-mocha
 *
 *  Builds the arguments for node, nyc and mocha from the options of a target.
 *  It is not part of the public interface and may change without notice.
 *
 *  @module grunt-nyc-mocha/options/builder
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #50 Check the option handling against the shared option rules
 *  - #92 fix: the option nyc.all has no effect
 *  - #93 fix: the documented option node.opts has no effect, the code reads node.options
 *  - #95 docs: the option quiet is not documented
 *  - #111 feat!: invalid option values make the task fail
 *  - #117 fix: mocha.bail false stops after the first failed test with mocha 12
 *  - #126 docs: unify the file headers and remove outdated comments
 *  - #137 fix: with cwd, nyc measures no files or mocha finds no test files
 *  - #140 feat: src without a matching file runs the default tests of mocha
 *  - #153 feat: a single pattern in src that matches no file goes unnoticed
 *  - #169 fix: with cwd, the ignore patterns of mocha have no effect
 *  - #170 fix: node.exec does not apply to the tests
 *  - #171 fix: with nyc.all, nyc reads options of mocha as its own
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

const nodepath = require( "node:path" );
const STRINGS  = require( "./strings" );
const utils    = require( "../utils"  );

/**
 *  The end of the message for patterns that match no file (#140).
 *
 *  @ignore
 */
const _MSG_NO_TEST_FILES = "so mocha decides which tests run. "
                         + "This is deprecated: from version 4.0.0 on, the task fails.";

/**
 *  The end of the message for patterns that match no file, while others match (#153).
 *
 *  @ignore
 */
const _MSG_OTHER_PATTERNS = "The tests of the other patterns run.";

/**
 *  Joins patterns for a message, each one in quotes.
 *
 *  @ignore
 */
const _quote = ( patterns ) => patterns.map(( pattern ) => `'${ pattern }'` ).join( ", " );

/**
 *  Returns the path of a test file as seen from another directory, with "/" as
 *  Grunt writes it. mocha compares its ignore patterns with this path (#169).
 *  An absolute path stays as it is. "./" in front of a "-" keeps mocha from
 *  reading the path as an option.
 *
 *  @ignore
 */
function _seenFrom( cwd, file ) {
  if ( nodepath.isAbsolute( file )) { return file; }
  const path = nodepath.relative( cwd, file ).replaceAll( nodepath.sep, "/" );
  return path.startsWith( "-" ) ? `./${ path }` : path;
}

/**
 *  Returns the entries of a target that name test files, in all ways to write
 *  the files of a Grunt target. They are read from the configuration of the
 *  target: `task.files` is empty if a pattern with `expand` matches no file.
 *
 *  @ignore
 *  @param   {grunt.task} task - The current Grunt task object.
 *  @returns {Array<{ patterns: string[], options: object }>} The patterns of each entry
 *           and the options that Grunt uses to find their files, e.g. `cwd`.
 */
function _getSources( task ) {
  const data    = task?.data;
  const isEntry = ( value ) => "src" in value || "dest" in value;
  const source  = ( src, options = { }) => ({
    patterns: [ src ].flat( Infinity ).filter(( pattern ) => typeof pattern === "string" ),
    options
  });

  if ( ! utils.isPlainObject( data )) {
       return [ source( data )];
  }

  const entries = isEntry( data ) ? [ data ] : [ data.files ].flat( Infinity );
  return entries.filter(( entry ) => utils.isPlainObject( entry )).flatMap(( entry ) => {
    if ( ! isEntry( entry )) {
         return Object.values( entry ).map(( src ) => source( src ));
    }
    const options = { ...entry };
    [ "src", "dest", "options" ].forEach(( name ) => { delete options[ name ]; });
    return [ source( entry.src, options )];
  });
}

/**
 *  Converts a set of Node.js options into a flat array of CLI arguments.
 *
 *  This function is intended for internal use only and is exported solely
 *  for unit testing during the build process. It assumes that its caller
 *  has already ensured the presence of required parameters; additional
 *  validation of the parameter content may be performed here in some cases.
 *
 *  If `options.node.exec` is not set, it is set to `process.execPath`.
 *
 *  @param   {grunt}    grunt   - The active Grunt instance, used for optional logging.
 *  @param   {object}   options - An object-literal containing Node.js options to convert.
 *  @returns {string[]} A flat array of CLI arguments suitable for spawning a Node process.
 */
module.exports.nodeOptionsToArgs = function nodeOptionsToArgs( grunt, options ) {
  const args = [ ];

  if ( ! options.node.exec ) {
       options.node.exec = process.execPath;
  }

  if ( options.node.opts ) {
       utils.forEachOption( grunt, options.node.opts, STRINGS.OPTIONS_NODE_OPTS, function( option ) {
         args.push( option );
       });
  }

  return args;
}

/**
 *  Converts NYC options into a flat array of CLI arguments for spawning processes.
 *
 *  This function is internal and exported only for unit testing during the build.
 *  It assumes that its caller has already ensured the presence of required 
 *  parameters; additional validation of the parameter content may be performed
 *  here in some cases.
 *
 *  Switches are passed with their value, e.g. `--all true`: nyc would take the
 *  path of mocha for a missing value, and read the options of mocha as its own.
 *
 *  @param   {grunt}    grunt   - The active Grunt instance, used for optional logging.
 *  @param   {object}   options - An object containing NYC CLI options to convert.
 *  @returns {string[]} A flat array of CLI arguments suitable for spawning NYC.
 */
module.exports.nycOptionsToArgs = function nycOptionsToArgs(grunt, options) {
  const args = [ ];

  /*
   *  NYC:  Set path to nyc
   */
  if ( ! options.nyc.exec ) {
       options.nyc.exec = utils.getNYCPath();
  }
  args.push( options.nyc.exec );

  /*
   *  NYC:  Set current working directory --cwd
   *        Note: nyc already runs in this directory and would apply a relative
   *        path a second time (#137)
   */
  if ( ! options.cwd ) {
       options.cwd = process.cwd();
  }
  args.push( STRINGS.OPTIONS_CWD, nodepath.resolve( options.cwd ));

  /*
   *  NYC:  Set directory for temporary files --temp-dir
   */
  if ( options.nyc.temp ) {
       args.push( STRINGS.OPTIONS_TEMP_DIR, nodepath.resolve( options.cwd, options.nyc.temp ));
  }

  /*
   *  NYC:  Set requires --require, -i
   */
  if ( options.nyc.requires ) {
       utils.forEachOption( grunt, options.nyc.requires, STRINGS.OPTIONS_NYC_REQUIRES, function( script ) {
         args.push( STRINGS.OPTIONS_REQUIRE, script );
       });
  }

  /*
   *  NYC:  Set excludes --exclude, -x
   */
  if ( options.nyc.excludes ) {
       utils.forEachOption( grunt, options.nyc.excludes, STRINGS.OPTIONS_NYC_EXCLUDES, function( exclude ) {
         args.push( STRINGS.OPTIONS_EXCLUDE, exclude );
       });
  }

  /*
   *  NYC:  Set includes --include, -i
   */
  if ( options.nyc.includes ) {
       utils.forEachOption( grunt, options.nyc.includes, STRINGS.OPTIONS_NYC_INCLUDES, function( include ) {
         args.push( STRINGS.OPTIONS_INCLUDE, include );
       });
  }

  /*
   *  NYC:  Set includes --extension, -e
   */
  if ( options.nyc.extensions ) {
       utils.forEachOption( grunt, options.nyc.extensions, STRINGS.OPTIONS_NYC_EXTENSIONS, function( extension ) {
         args.push( STRINGS.OPTIONS_EXTENSION, extension );
       });
  }

  /*
   *  NYC:  Set coverage directory --report-dir
   */
  if ( options.nyc.coverage.dir ) {
       args.push( STRINGS.OPTIONS_REPORT_DIR, nodepath.resolve( options.cwd, options.nyc.coverage.dir ));
  }

  /*
   *  NYC:  Set includes --reporter, -r
   */
  if ( options.nyc.coverage.reporter ) {
       utils.forEachOption( grunt, options.nyc.coverage.reporter, STRINGS.OPTIONS_NYC_COVERAGE_REPORTER, function( reporter ) {
         args.push( STRINGS.OPTIONS_REPORTER, reporter );
       });
  }

  /*
   *  NYC:  Set coverage check values
   */
  if ( options.nyc.coverage.check ) {
       args.push( STRINGS.OPTIONS_CHECK_COVERAGE, STRINGS.TRUE );
       if ( options.nyc.coverage.perfile ) {
            args.push( STRINGS.OPTIONS_PER_FILE, STRINGS.TRUE );
       }
       if ( typeof options.nyc.coverage.branches === "number" ) {
            args.push( STRINGS.OPTIONS_BRANCHES, options.nyc.coverage.branches );
       }
       if ( typeof options.nyc.coverage.functions === "number" ) {
            args.push( STRINGS.OPTIONS_FUNCTIONS, options.nyc.coverage.functions );
       }
       if ( typeof options.nyc.coverage.lines === "number" ) {
            args.push( STRINGS.OPTIONS_LINES, options.nyc.coverage.lines );
       }
       if ( typeof options.nyc.coverage.statements === "number" ) {
            args.push( STRINGS.OPTIONS_STATEMENTS, options.nyc.coverage.statements );
       }
  }

  /*
   *  NYC:  Set if nyc should instrument all files --all
   *        Note: the value is required (#171)
   */
  if ( options.nyc.all === true ) {
       args.push( STRINGS.OPTIONS_ALL, STRINGS.TRUE );
  }

  /*
   *  NYC:  Set, if nyc should clean the .nyc_output folder before running tests.
   *        Note: defaults to undefined, to have nyc use its default settings
   */
  if ( options.nyc.clean === true ) {
       args.push( STRINGS.OPTIONS_CLEAN, STRINGS.TRUE );
  }
  else if ( options.nyc.clean === false ) {
       args.push( STRINGS.OPTIONS_CLEAN, STRINGS.FALSE );
  }

  /*
   *  NYC:  Set, if nyc should produce sourcemaps --produce-source-map
   *        Note: defaults to undefined, to have nyc use its default settings
   */
  if ( options.nyc.sourcemap.create === true ) {
       args.push( STRINGS.OPTIONS_PRODUCE_SOURCEMAP, STRINGS.TRUE );
  }
  else if ( options.nyc.sourcemap.create === false ) {
       args.push( STRINGS.OPTIONS_PRODUCE_SOURCEMAP, STRINGS.FALSE );
  }

  /*
   *  NYC:  Set, if nyc should detect and handle sourcemaps --source-map
   *        Note: defaults to undefined, to have nyc use its default settings
   */
  if ( options.nyc.sourcemap.use === true ) {
       args.push( STRINGS.OPTIONS_SOURCEMAP, STRINGS.TRUE );
  }
  else if ( options.nyc.sourcemap.use === false ) {
       args.push( STRINGS.OPTIONS_SOURCEMAP, STRINGS.FALSE );
  }

  /*
   *  NYC:  Set additional options
   *        This is an array where developers can pass nyc options which are not covered
   *        by the grunt-nyc-mocha plugin.
   */
  if ( options.nyc.opts ) {
       utils.forEachOption( grunt, options.nyc.opts, STRINGS.OPTIONS_NYC_OPTS, function( option ) {
         args.push( option );
       });
  }

  return args;
}

/**
 *  Converts Mocha options into a flat array of CLI arguments for spawning processes.
 *
 *  This function is internal and exported only for unit testing during the build.
 *  It assumes that its caller has already ensured the presence of required 
 *  parameters; additional validation of the parameter content may be performed
 *  here in some cases.
 *
 *  @param   {grunt}    grunt    - The active Grunt instance, used for optional logging.
 *  @param   {object}   options  - An object containing Mocha CLI options to convert.
 *  @returns {string[]} A flat array of CLI arguments suitable for spawning Mocha.
 */
module.exports.mochaOptionsToArgs = function mochaOptionsToArgs( grunt, options ) {
  const args = [ ];

  /*
   *  Append mocha and mocha options
   */
  if ( ! options.mocha.exec ) {
       options.mocha.exec = utils.getMochaPath();
  }
  args.push( options.mocha.exec );

  /*
   *  mocha:  bailout on first test failure --bail, -b, --no-bail
   *          Note: mocha 12 reads the value in "--bail false" as a test file (#117)
   */
  if ( options.mocha.bail === true ) {
       args.push( STRINGS.OPTIONS_BAILOUT );
  }
  else if ( options.mocha.bail === false ) {
       args.push( STRINGS.OPTIONS_NO_BAILOUT );
  }

  /*
   *  mocha:  exit  force mocha to leave after completing tests --exit
   */
  if ( options.mocha.exit === true ) {
       args.push( STRINGS.OPTIONS_EXIT );
  }

  /*
   *  mocha:  test timeout threshold (in milliseconds) --timeout
   */
  if ( typeof options.mocha.timeout === "number" ) {
       args.push( STRINGS.OPTIONS_TIMEOUT, options.mocha.timeout );
  }

  /*
   *  mocha:  user interface --ui
   */
  if ( options.mocha.ui ) {
       args.push( STRINGS.OPTIONS_UI, options.mocha.ui );
  }

  /*
   *  mocha:  force colored output --color
   */
  if ( options.mocha.color ) {
       args.push( STRINGS.OPTIONS_COLOR );
  }

  /*
   *  mocha:  look for tests in subdirectories --recursive
   */
  if ( options.mocha.recursive ) {
       args.push( STRINGS.OPTIONS_RECURSIVE );
  }

  /*
   *  mocha:  Set additional options
   *          This is an array where developers can pass mocha options which
   *          are not covered by the grunt-nyc-mocha plugin.
   */
  if ( options.mocha.opts ) {
       utils.forEachOption( grunt, options.mocha.opts, STRINGS.OPTIONS_MOCHA_OPTS, function( option ) {
         args.push( option );
       });
  }

  return args;
}

/**
 *  Returns the patterns that a target names for its test files.
 *
 *  @param   {grunt.task} task - The current Grunt task object.
 *  @returns {string[]} The patterns; empty if the target names none.
 */
module.exports.getPatterns = function getPatterns( task ) {
  return _getSources( task ).flatMap(({ patterns }) => patterns );
}

/**
 *  Returns the patterns of a target that match no file on their own (#153).
 *  Every pattern is expanded by Grunt with the options of its entry, in the same
 *  way as for the task. Patterns that exclude files (`!…`) are left out.
 *
 *  @param   {grunt}      grunt - The active Grunt instance, which finds the files.
 *  @param   {grunt.task} task  - The current Grunt task object.
 *  @returns {string[]} The patterns without a file, each one once.
 *  @throws  {Error} Throws if `grunt` is missing.
 */
module.exports.getUnmatchedPatterns = function getUnmatchedPatterns( grunt, task ) {
  if ( ! grunt ) {
       throw new Error( STRINGS.ERROR_MSG_MISSING_GRUNT );
  }

  const unmatched = _getSources( task ).flatMap(({ patterns, options }) => {
    return patterns.filter(( pattern ) => ! pattern.startsWith( "!" )
                                       && grunt.file.expand( options, pattern ).length === 0 );
  });

  return [ ...new Set( unmatched )];
}

/**
 *  Converts grunt task-specific options for 'nyc_mocha' into a structured
 *  set of CLI arguments for Node, NYC, and Mocha.
 *
 *  This internal function combines the outputs of `nodeOptionsToArgs`,
 *  `nycOptionsToArgs`, and `mochaOptionsToArgs`, then appends the test files
 *  at the end, as required by Mocha.
 *
 *  nyc starts mocha in another process, by default with the `node` in `PATH`.
 *  If `options.node.exec` is set, its value is put in front of the path of
 *  mocha, so that the tests run with this Node.js as well (#170).
 *
 *  Grunt finds the test files relative to its own working directory. If
 *  `options.cwd` is another directory, they are passed relative to it, because
 *  the ignore patterns of mocha refer to it as well (#169). Absolute paths stay
 *  absolute.
 *
 *  If the patterns of the target match no file, mocha gets no test file and
 *  decides itself which tests run. This is deprecated and logged (#140). If
 *  only some of the patterns match no file, these are logged as well (#153).
 *
 *  @param   {grunt}      grunt   - The active Grunt instance, used for optional logging.
 *  @param   {grunt.task} task    - The current Grunt task object containing file info.
 *  @param   {object}     options - An object containing Node, NYC, and Mocha CLI options.
 *  @returns {{ args: string[], opts: object }}  An object with a flat array of CLI arguments
 *                                               and the original options object.
 *  @throws  {Error} Throws if `grunt`, `task`, or `options` are missing.
 */
module.exports.toArgsImpl = function toArgsImpl( grunt, task, options ) {
  if ( ! grunt ) {
       throw new Error( STRINGS.ERROR_MSG_MISSING_GRUNT );
  }
  else if ( ! task ) {
       throw new Error( STRINGS.ERROR_MSG_MISSING_TASK_II );
  }
  else if ( ! options ) {
       throw new Error( STRINGS.ERROR_MSG_MISSING_OPTIONS );
  }

  // read first: 'nodeOptionsToArgs' sets the default (#170)
  const testnode = options.node.exec ? [ options.node.exec ] : [ ];
  const nodeargs = module.exports.nodeOptionsToArgs(  grunt, options );
  const nycargs  = module.exports.nycOptionsToArgs(   grunt, options );
  const mochargs = module.exports.mochaOptionsToArgs( grunt, options );

  const args     = [ ...nodeargs, ...nycargs, ...testnode, ...mochargs ];
  const retval   = { args, opts: options };

  const patterns = module.exports.getPatterns( task );
  if ( task.filesSrc.length === 0 ) {
       if ( patterns.length > 0 ) {
            grunt.log.writeln( `Warning: no file matches ${ _quote( patterns )} in 'src', ${ _MSG_NO_TEST_FILES }` );
       }
  }
  else if ( patterns.length > 1 ) { // a single pattern has matched the files
       const unmatched = module.exports.getUnmatchedPatterns( grunt, task );
       if ( unmatched.length > 0 ) {
            grunt.log.writeln( `Warning: no file matches ${ _quote( unmatched )} in 'src'. ${ _MSG_OTHER_PATTERNS }` );
       }
  }

  /*
   *  mocha:  append test files
   *  Testfiles must be appended at the end of the arguments array.
   *  That's why this is done here and not within 'mochaOptionsToArgs'
   */
  const incwd = nodepath.relative( process.cwd(), options.cwd ) === "";
  const files = incwd ? task.filesSrc : task.filesSrc.map(( file ) => _seenFrom( options.cwd, file ));
  retval.args = args.concat( files );

  return retval;
}
