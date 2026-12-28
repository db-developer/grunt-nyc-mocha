/**
 *  src/test/package/90.01.package.spec.js: grunt-nyc-mocha
 *
 *  Test of the packed plugin: 'grunt test_package' packs build/ into dist/
 *  and installs the tgz twice into an empty project below
 *  src/test/tmp/package/: with the current ("current") and with the lowest
 *  supported ("lowest") versions of the peer dependencies grunt, mocha and
 *  nyc. This test runs the plugin there through Grunt. It does not run with
 *  'grunt test'.
 *
 *  Covers:
 *  - the installed plugin: its files, 'main' and the public script
 *  - the peer dependencies: resolved inside the empty project, in the
 *    version of the stage
 *  - the README examples, read from the installed README, with the coverage
 *    report
 *  - the example of docs/options.md, read from the repository: it meets its own
 *    thresholds, also if a report already exists, and measures only the sources
 *  - coverage thresholds, with and without the option nyc.all
 *  - options of mocha that nyc knows as well, with the option nyc.all
 *  - a relative working directory: the test files, the coverage, the ignore
 *    patterns of mocha and a test file whose name starts with '-'
 *  - patterns in 'src' without a file, and a target without 'src'
 *  - a run that measures no file, with and without a check of the coverage, and
 *    because the test imports an ES module
 *  - unknown options, also in the examples of the documentation
 *  - an option of Node.js in 'mocha.opts' reaches the tests
 *  - the tests run with the Node.js of 'node.exec'
 *  - a failing test, a missing working directory, an invalid option and a
 *    missing target, with their messages
 *  - the environment variable DRYRUN: "true" runs no test, "" runs the tests;
 *    a dry run names patterns without a file as well
 *
 *//*
 *  Issues:
 *  - #74 ci: test the packed plugin with the current and the lowest peer dependencies (test_package)
 *  - #76 build: the npm package contains docs/
 *  - #123 fix: a failed run does not name its cause, and a failed start ends Grunt
 *  - #125 test: correct test titles, replace the async hooks and run the README examples
 *  - #126 docs: unify the file headers and remove outdated comments
 *  - #137 fix: with cwd, nyc measures no files or mocha finds no test files
 *  - #138 docs: the example in docs/options.md misses its own coverage thresholds
 *  - #140 feat: src without a matching file runs the default tests of mocha
 *  - #147 feat: options that the task does not know are ignored without a message
 *  - #153 feat: a single pattern in src that matches no file goes unnoticed
 *  - #155 feat: a run that measures no file meets every coverage threshold without a message
 *  - #166 docs: whether a dry run fails for patterns without a file is not defined
 *  - #168 fix: options of Node.js in mocha.opts have no effect with mocha 11 and earlier
 *  - #169 fix: with cwd, the ignore patterns of mocha have no effect
 *  - #170 fix: node.exec does not apply to the tests
 *  - #171 fix: with nyc.all, nyc reads options of mocha as its own
 *  - #176 docs: that nyc does not measure imported ES modules is not documented
 *  - #201 fix: --stack does not show the stack trace of the error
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

const fs                         = require( "node:fs"            );
const path                       = require( "node:path"          );
const { spawnSync }              = require( "node:child_process" );
const expect                     = require( "expect.js"          );
const { name, peerDependencies } = require( "../../../package.json" );

/**
 *  The directory of the empty projects, one per stage.
 *
 *  @type {string}
 */
const PACKAGEDIR  = path.resolve( __dirname, "../tmp/package" );

/**
 *  The files of the empty project: Gruntfile, run.js, modules and tests.
 *
 *  @type {string}
 */
const TEMPLATEDIR = path.resolve( __dirname, "../templates/package" );

/**
 *  The Gruntfile of the project for the example of docs/options.md.
 *
 *  @type {string}
 */
const OPTIONSDIR  = path.resolve( __dirname, "../templates/options" );

/**
 *  The documentation of the options. The package does not contain it.
 *
 *  @type {string}
 */
const OPTIONSDOC  = path.resolve( __dirname, "../../../docs/options.md" );

/**
 *  The environment variables that are not passed on to the runs in the empty
 *  project: DRYRUN, and those that change how Node.js, nyc and mocha run.
 *
 *  @type {RegExp}
 */
const ENV_REMOVED = /^(DRYRUN|NODE_OPTIONS|NODE_V8_COVERAGE|(NYC|MOCHA|SPAWN_WRAP)_.*)$/i;

/**
 *  The output of mocha for the passing test of the empty project.
 *
 *  @type {string}
 */
const TESTTITLE   = "run by the packed grunt-nyc-mocha";

/**
 *  The start of the warning for unknown options (#147).
 *
 *  @type {string}
 */
const UNKNOWN     = "Warning: the task ignores options that it does not know:";

/**
 *  Reads the version of a package below a node_modules directory. The
 *  package.json is read as a file: not every package exports it.
 *
 *  @param  {string} modules the node_modules directory
 *  @param  {string} peer    the name of the package
 *  @returns {string} the version of the package
 */
function versionOf( modules, peer ) {
  return JSON.parse( fs.readFileSync( path.join( modules, peer, "package.json" ), "utf8" )).version;
}

/**
 *  The expected version of a peer dependency per stage, as the task
 *  configuration call_npm installs it.
 *
 *  @type {Object<string, function(string): string>}
 */
const STAGES = {
  current: ( peer ) => versionOf( path.resolve( __dirname, "../../../node_modules" ), peer ),
  lowest:  ( peer ) => peerDependencies[ peer ].replace( /^>=/, "" )
};

/**
 *  Runs a target of the task nyc_mocha in an empty project, without the
 *  environment variables of ENV_REMOVED; the caller sets DRYRUN with
 *  'dryrun'.
 *
 *  @param  {string} cwd      the directory of the empty project
 *  @param  {string} target   the target of nyc_mocha
 *  @param  {string} [dryrun] the value of DRYRUN for the run; not set if omitted
 *  @returns {{status: number, output: string}} exit code and the output
 */
function runGrunt( cwd, target, dryrun ) {
  return run( cwd, [ `nyc_mocha:${ target }` ], dryrun );
}

/**
 *  Runs Grunt in an empty project, see runGrunt.
 *
 *  @param  {string}        cwd      the directory of the empty project
 *  @param  {Array<string>} args     the arguments for Grunt
 *  @param  {string}        [dryrun] the value of DRYRUN for the run; not set if omitted
 *  @returns {{status: number, output: string}} exit code and the output
 */
function run( cwd, args, dryrun ) {
  const env = Object.fromEntries( Object.entries( process.env ).filter(([ key ]) => ! ENV_REMOVED.test( key )));
  if ( dryrun !== undefined ) { env.DRYRUN = dryrun; }
  const result = spawnSync( process.execPath, [ "run.js", ...args ], { cwd, env, encoding: "utf8" });
  return { status: result.status, output: `${ result.stdout }${ result.stderr }` };
}

/**
 *  Returns the JavaScript example of a Markdown text whose first line starts
 *  with a comment.
 *
 *  @param  {string} readme  the content of the README or another Markdown file
 *  @param  {string} comment the start of the first line of the example
 *  @returns {string} the code of the example
 */
function exampleOf( readme, comment ) {
  const found = readme.replaceAll( "\r\n", "\n" ).split( "```javascript\n" ).slice( 1 )
                      .map((    part ) => part.split( "\n```" )[ 0 ])
                      .filter(( code ) => code.startsWith( comment ));
  expect( found ).to.have.length( 1 );
  return found[ 0 ];
}

for ( const [ stage, expected ] of Object.entries( STAGES )) {
  describe( `90.01.package.spec.js - Testing the packed plugin with the ${ stage } versions (#74)`, function() {
    this.timeout( 60000 );

    const cwd    = path.join( PACKAGEDIR, stage );
    const plugin = path.join( cwd, "node_modules", name );

    before(() => { fs.cpSync( TEMPLATEDIR, cwd, { recursive: true }); });

    it( "Plugin should be installed with 'tasks/tasks.js' and 'lib/index.js'", () => {
      expect( fs.existsSync( path.join( plugin, "tasks", "tasks.js" ))).to.be( true );
      expect( fs.existsSync( path.join( plugin, "lib",   "index.js" ))).to.be( true );
    });

    it( "Plugin should contain only the files of the package (#76)", () => {
      const entries = fs.readdirSync( plugin ).filter(( entry ) => entry !== "node_modules" );
      expect( entries.sort()).to.eql([ "AI.md", "CHANGELOG.md", "LICENSE", "README.md",
                                       "lib", "package.json", "scripts", "tasks" ]);
    });

    it( "'main' and the script 'sourcemapsupport' should resolve to files of the plugin (#76)", () => {
      const resolve = ( id ) => path.relative( plugin, require.resolve( id, { paths: [ cwd ]}));
      expect( resolve( name )).to.be( path.join( "tasks", "tasks.js" ));
      expect( resolve( `${ name }/scripts/sourcemapsupport` )).to.be( path.join( "scripts", "sourcemapsupport.js" ));
      expect( require( path.join( plugin, "tasks", "tasks.js" ))).to.be.a( "function" );
    });

    for ( const peer of Object.keys( peerDependencies )) {
      it( `'${ peer }' should resolve inside the empty project, in version ${ expected( peer ) }`, () => {
        const file = require.resolve( peer, { paths: [ plugin ]});
        expect( file.startsWith( path.join( cwd, "node_modules", peer ) + path.sep )).to.be( true );
        expect( versionOf( path.join( cwd, "node_modules" ), peer )).to.be( expected( peer ));
      });
    }

    it( "README example of the raw usage should run the test as printed (#125)", () => {
      const readme = fs.readFileSync( path.join( plugin, "README.md" ), "utf8" );
      fs.writeFileSync( path.join( cwd, "Gruntfile.raw.js" ), exampleOf( readme, "// extract from Gruntfile.js" ));
      const result = run( cwd, [ "--gruntfile", "Gruntfile.raw.js" ]);
      expect( result.output ).not.to.contain( UNKNOWN );
      expect( result.output ).to.contain( TESTTITLE );
      expect( result.status ).to.be( 0 );
    });

    // load-grunt-config and load-grunt-tasks are not installed in the empty
    // project; Node.js finds those of this repository above it
    it( "README example with 'load-grunt-config' should run the test and write the report to 'dist/coverage/' (#125)", () => {
      const readme = fs.readFileSync( path.join( plugin, "README.md" ), "utf8" );
      const config = path.join( cwd, ".config", "grunt" );
      fs.mkdirSync( config, { recursive: true });
      fs.writeFileSync( path.join( cwd, "Gruntfile.config.js" ), exampleOf( readme, "// extract from (a much cleaner) Gruntfile.js" ));
      fs.writeFileSync( path.join( config, "nyc_mocha.js" ),     exampleOf( readme, "// extract from nyc_mocha.js" ));
      const result = run( cwd, [ "--gruntfile", "Gruntfile.config.js" ]);
      expect( result.output ).not.to.contain( UNKNOWN );
      expect( result.output ).to.contain( TESTTITLE );
      expect( result.status ).to.be( 0 );
      const report = fs.readFileSync( path.join( cwd, "dist", "coverage", "index.html" ), "utf8" );
      expect( report.includes( "covered.js" )).to.be( true );
    });

    describe( "Example of docs/options.md (#138)", () => {
      const project = path.join( cwd, "options" );
      const report  = path.join( project, "dist", "coverage" );

      // a project of its own, without the untested file: the example sets 'nyc.all'
      before(() => {
        const copy = ( ...names ) => fs.cpSync( path.join( TEMPLATEDIR, ...names ), path.join( project, ...names ));
        copy( "package.json" );
        copy( "run.js" );
        copy( "src", "lib",  "covered.js" );
        copy( "src", "test", "covered.spec.js" );
        fs.cpSync( OPTIONSDIR, project, { recursive: true });
        const config = path.join( project, ".config", "grunt" );
        fs.mkdirSync( config, { recursive: true });
        fs.writeFileSync( path.join( config, "nyc_mocha.js" ),
                          exampleOf( fs.readFileSync( OPTIONSDOC, "utf8" ), "// .config/grunt/nyc_mocha.js" ));
      });

      // the second run finds the scripts of the report of the first one
      for ( const time of [ "first", "second" ]) {
        it( `Target 'test' should meet its thresholds and measure only the sources in the ${ time } run`, () => {
          expect( fs.existsSync( report )).to.be( time === "second" );
          const result = runGrunt( project, "test" );
          expect( result.output ).not.to.contain( UNKNOWN );
          expect( result.output ).to.contain( TESTTITLE );
          expect( result.output ).not.to.contain( "does not meet global threshold" );
          expect( result.status ).to.be( 0 );
          const pages = fs.readdirSync( report, { recursive: true }).filter(( file ) => file.endsWith( ".js.html" ));
          expect( pages.map(( file ) => path.basename( file ))).to.eql([ "covered.js.html" ]);
        });
      }

      it( "Target 'quick' should run the test", () => {
        const result = runGrunt( project, "quick" );
        expect( result.output ).not.to.contain( UNKNOWN );
        expect( result.output ).to.contain( TESTTITLE );
        expect( result.status ).to.be( 0 );
      });
    });

    it( "Target 'covered' should meet the thresholds: without 'nyc.all' the untested file does not count", () => {
      const result = runGrunt( cwd, "covered" );
      expect( result.output ).to.contain( TESTTITLE );
      expect( result.output ).not.to.contain( "measured no file" );
      expect( result.status ).to.be( 0 );
    });

    // the targets that must fail check the message as well: a task can also
    // fail for a reason that nobody expected
    it( "Target 'untested' with 'nyc.all' should fail, because the untested file misses the threshold", () => {
      const result = runGrunt( cwd, "untested" );
      expect( result.status ).not.to.be( 0 );
      expect( result.output ).to.contain( TESTTITLE );
      expect( result.output ).to.contain( "ERROR: Coverage for lines (50%) does not meet global threshold (100%)" );
    });

    it( "Target 'alldot' with 'nyc.all' should succeed: nyc does not read the reporter of mocha (#171)", () => {
      const result = runGrunt( cwd, "alldot" );
      expect( result.output ).not.to.contain( "Cannot find module" );
      expect( result.output ).to.contain( "1 passing" );
      expect( result.status ).to.be( 0 );
    });

    it( "Target 'allexcl' with 'nyc.all' should fail: nyc measures the file that mocha excludes (#171)", () => {
      const result = runGrunt( cwd, "allexcl" );
      expect( result.output ).to.contain( TESTTITLE );
      expect( result.output ).to.contain( "ERROR: Coverage for lines (50%) does not meet global threshold (100%)" );
      expect( result.status ).not.to.be( 0 );
    });

    it( "Target 'failing' should fail with the failed test", () => {
      const result = runGrunt( cwd, "failing" );
      expect( result.status ).not.to.be( 0 );
      expect( result.output ).to.contain( "failed on purpose" );
      expect( result.output ).to.contain( "'nyc mocha' failed with exit code 1" );
    });

    it( "Target 'nocwd' should fail with the message for the missing working directory (#123)", () => {
      const result = runGrunt( cwd, "nocwd" );
      expect( result.status ).not.to.be( 0 );
      expect( result.output ).to.contain( "Warning: cwd: 'does-not-exist' does not exist" );
      expect( result.output ).to.contain( "Use --force to continue." ); // a failed task, no fatal error of Grunt
    });

    it( "Target 'subtests' should run the test that 'src' finds in the relative 'cwd' and measure its files (#137)", () => {
      const result = runGrunt( cwd, "subtests" );
      expect( result.output ).to.contain( "run in the sub-project" );
      expect( result.output ).to.match( /Functions\s*: 50% \( 1\/2 \)/ );
      expect( result.status ).to.be( 0 );
    });

    it( "Target 'subcheck' should fail, because the relative 'cwd' misses the threshold (#137)", () => {
      const result = runGrunt( cwd, "subcheck" );
      expect( result.output ).to.contain( "run in the sub-project" );
      expect( result.output ).to.contain( "ERROR: Coverage for functions (50%) does not meet global threshold (100%)" );
      expect( result.status ).not.to.be( 0 );
    });

    it( "Target 'subignore' should not run the test that '--ignore' excludes, relative to 'cwd' (#169)", () => {
      const result = runGrunt( cwd, "subignore" );
      expect( result.output ).to.contain( "run in the sub-project" );
      expect( result.output ).to.contain( "1 passing" );
      expect( result.output ).not.to.contain( "must be ignored" );
      expect( result.status ).to.be( 0 );
    });

    it( "Target 'subconfig' should not run the test that '.mocharc.json' of the sub-project excludes (#169)", () => {
      const result = runGrunt( cwd, "subconfig" );
      expect( result.output ).to.contain( "run with the configuration of the sub-project" );
      expect( result.output ).to.contain( "1 passing" );
      expect( result.output ).not.to.contain( "must be ignored" );
      expect( result.status ).to.be( 0 );
    });

    it( "Target 'subdash' should run a test file whose name starts with '-' (#169)", () => {
      const result = runGrunt( cwd, "subdash" );
      expect( result.output ).to.contain( "run although its name starts with a dash" );
      expect( result.output ).to.contain( "1 passing" );
      expect( result.status ).to.be( 0 );
    });

    it( "Target 'nomatch' should name its pattern and run the default test of mocha (#140)", () => {
      const result = runGrunt( cwd, "nomatch" );
      expect( result.output ).to.contain( "Warning: no file matches 'nomatch/*.spec.js' in 'src'" );
      expect( result.output ).to.contain( "run by the default of mocha" );
      expect( result.status ).to.be( 0 );
    });

    it( "Target 'partly' should name the pattern without a file and run the tests of the other one (#153)", () => {
      const result = runGrunt( cwd, "partly" );
      expect( result.output ).to.contain( "Warning: no file matches 'nomatch/*.spec.js' in 'src'. The tests of the other patterns run." );
      expect( result.output ).to.contain( TESTTITLE );
      expect( result.output ).not.to.contain( "run by the default of mocha" );
      expect( result.status ).to.be( 0 );
    });

    it( "Target 'nosrc' should run the default test of mocha without a warning (#140)", () => {
      const result = runGrunt( cwd, "nosrc" );
      expect( result.output ).not.to.contain( "no file matches" );
      expect( result.output ).to.contain( "run by the default of mocha" );
      expect( result.status ).to.be( 0 );
    });

    it( "Target 'nofile' should warn that no file was measured, and succeed (#155)", () => {
      const result = runGrunt( cwd, "nofile" );
      expect( result.output ).to.contain( TESTTITLE );
      expect( result.output ).to.contain( "Warning: nyc measured no file" );
      expect( result.status ).to.be( 0 );
    });

    it( "Target 'esmodule' should warn and name the cause: nyc does not measure the imported ES module (#176)", () => {
      const result = runGrunt( cwd, "esmodule" );
      expect( result.output ).to.contain( "run with an ES module" );
      expect( result.output ).to.contain( "Warning: nyc measured no file" );
      expect( result.output ).to.contain( "nyc does not measure ES modules that are loaded with 'import'." );
      expect( result.status ).to.be( 0 );
    });

    it( "Target 'nocheck' should not warn, as it checks no threshold (#155)", () => {
      const result = runGrunt( cwd, "nocheck" );
      expect( result.output ).to.contain( TESTTITLE );
      expect( result.output ).not.to.contain( "measured no file" );
      expect( result.status ).to.be( 0 );
    });

    it( "Target 'unknown' should name its unknown options once and run the test (#147)", () => {
      const result = runGrunt( cwd, "unknown" );
      expect( result.output.split( UNKNOWN )).to.have.length( 2 );
      expect( result.output ).to.contain( `${ UNKNOWN } 'nyc.include', 'nyc.coverage.line'. Check their spelling and their section.` );
      expect( result.output ).to.contain( TESTTITLE );
      expect( result.status ).to.be( 0 );
    });

    it( "Target 'nodeflag' should run the test with the option of Node.js in 'mocha.opts' (#168)", () => {
      const result = runGrunt( cwd, "nodeflag" );
      expect( result.output ).to.contain( "run with --expose-gc" );
      expect( result.output ).to.match( /Lines\s*: 100% \( 2\/2 \)/ ); // measured in the second process of mocha
      expect( result.status ).to.be( 0 );
    });

    it( "Target 'nodeexec' should run the test with the Node.js of 'node.exec' (#170)", () => {
      // a copy with a name of its own: neither PATH nor Grunt leads to it
      const extension = path.extname( process.execPath );
      fs.copyFileSync( process.execPath, path.join( cwd, "nodeexec", `mynode${ extension }` ));
      const result = runGrunt( cwd, "nodeexec" );
      expect( result.output ).to.contain( "run by mynode" );
      expect( result.output ).to.match( /Lines\s*: 100% \( 2\/2 \)/ );
      expect( result.status ).to.be( 0 );
    });

    it( "Target 'failing' with DRYRUN=true should succeed without running the test", () => {
      const result = runGrunt( cwd, "failing", "true" );
      expect( result.status ).to.be( 0 );
      expect( result.output ).to.contain( "Will execute (stdio: 'inherit')" );
      expect( result.output ).not.to.contain( "failed on purpose" );
    });

    it( "Target 'nomatch' with DRYRUN=true should announce the failure, and succeed without running a test (#166)", () => {
      const result = runGrunt( cwd, "nomatch", "true" );
      expect( result.status ).to.be( 0 );
      expect( result.output ).to.contain( "Warning: no file matches 'nomatch/*.spec.js' in 'src'" );
      expect( result.output ).to.contain( "from version 4.0.0 on, the task fails" );
      expect( result.output ).to.contain( "Will execute (stdio: 'inherit')" );
      expect( result.output ).not.to.contain( "run by the default of mocha" );
    });

    it( "Target 'covered' with DRYRUN=\"\" should run the test", () => {
      const result = runGrunt( cwd, "covered", "" );
      expect( result.status ).to.be( 0 );
      expect( result.output ).to.contain( TESTTITLE );
    });

    it( "Target 'invalid' should fail with the message for the option value", () => {
      const result = runGrunt( cwd, "invalid" );
      expect( result.status ).not.to.be( 0 );
      expect( result.output ).to.contain( "Invalid value for option 'mocha.color': expected true or false, got 'false'" );
      expect( result.output ).not.to.contain( TESTTITLE );
    });

    it( "Target 'missing' should fail with the message of Grunt", () => {
      const result = runGrunt( cwd, "missing" );
      expect( result.status ).not.to.be( 0 );
      expect( result.output ).to.contain( "Required config property \"nyc_mocha.missing\" missing" );
    });
  });
}
