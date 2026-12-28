/**
 *  src/test/lib/23.00.options.builder.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/options/builder.js'.
 *
 *  Covers:
 *  - exports
 *  - function 'toArgsImpl'
 *  - parameters of function 'toArgsImpl'
 *  - option handling of function 'toArgsImpl'
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #50 Check the option handling against the shared option rules
 *  - #59 test: drop the pre-Node-16 error message and comment out console output in the tests
 *  - #92 fix: the option nyc.all has no effect
 *  - #93 fix: the documented option node.opts has no effect, the code reads node.options
 *  - #95 docs: the option quiet is not documented
 *  - #111 feat!: invalid option values make the task fail
 *  - #117 fix: mocha.bail false stops after the first failed test with mocha 12
 *  - #125 test: correct test titles, replace the async hooks and run the README examples
 *  - #126 docs: unify the file headers and remove outdated comments
 *  - #137 fix: with cwd, nyc measures no files or mocha finds no test files
 *  - #139 test: some tests check the presence of an option, but not its value
 *  - #169 fix: with cwd, the ignore patterns of mocha have no effect
 *  - #170 fix: node.exec does not apply to the tests
 *  - #171 fix: with nyc.all, nyc reads options of mocha as its own
 *  - #202 test: comparisons do not show the values if they fail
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

const expect = require( "expect.js" );
const path   = require( "node:path" );

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/options/builder.js'`, () => {
  const builder   = require( "../../lib/options/builder" );
  const options   = require( "../../lib/options/options" );
  const constants = require( "./00.00.constants" );

  let env;
  before( function ( done ) {
    constants.env.then(( value ) => { env = value; done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing exports of module 'lib/options/builder'", () => {
    it( "Function 'toArgsImpl' should exist", () => {
        expect( builder.toArgsImpl ).not.to.be( undefined  );
        expect( builder.toArgsImpl ).not.to.be( null       );
        expect( builder.toArgsImpl ).to.be.a(   "function" );
    });
  });

  describe( "Testing function 'toArgsImpl' of module 'lib/options/builder'", () => {
    describe( "Testing parameters of function 'toArgsImpl'", () => {
      it( "should be callable without parameter 'grunt' {grunt} but fail", () => {
          const errmsg  = "Function 'toArgsImpl': missing parameter 'grunt'.";
          expect(() => { builder.toArgsImpl()}).to.throwException(( error ) => {
            // console.log( error );
            expect( error ).to.be.an( Error );
            expect( error.message ).to.be( errmsg );
          });
      });

      it( "should be callable without parameter 'task' {task} but get rejected", () => {
          const errmsg  = "Function 'toArgsImpl': missing parameter 'task'.";
          expect(() => { builder.toArgsImpl( env.grunt )}).to.throwException(( error ) => {
            // console.log( error );
            expect( error ).to.be.an( Error );
            expect( error.message ).to.be( errmsg );
          });
      });

      it( "should be callable without parameter 'options' {Object} but get rejected", () => {
          const errmsg  = "Function 'toArgsImpl': missing parameter 'options'.";
          expect(() => { builder.toArgsImpl( env.grunt, env.task )}).to.throwException(( error ) => {
            // console.log( error );
            expect( error ).to.be.an( Error );
            expect( error.message ).to.be( errmsg );
          });
      });
    });

    describe( "Testing option handling of function 'toArgsImpl'", () => {
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve", () => {
          const opts = options.getTaskOptions( env.task );
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value );
            expect( value ).to.be.an( "object" );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.node.opts = [ 'fun' ])", () => {
          const opts = options.getTaskOptions( env.task );
                opts.node.opts = [ "fun" ];
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts )
            // console.log( value );
            expect( value ).to.be.an( "object" );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.node.exec = process.execPath)", () => {
          const opts = options.getTaskOptions( env.task );
                opts.node.exec = process.execPath;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts )
            // console.log( value );
            expect( value ).to.be.an( "object" );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.cwd = undefined)", () => {
          const  opts = options.getTaskOptions( env.task );
          delete opts.cwd;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value );
            expect( value ).to.be.an( "object" );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      describe( "Testing option 'node.exec' (#170)", () => {
        const EXEC    = "/somewhere/node";
        const argsFor = ( exec ) => {
          const opts           = options.getTaskOptions( env.task );
                opts.node.exec = exec;
                opts.node.opts = [ "--expose-gc" ];
          const { args }       = builder.toArgsImpl( env.grunt, env.task, opts );
          return { args, nyc: args.indexOf( opts.nyc.exec ), mocha: args.indexOf( opts.mocha.exec )};
        };

        it( "should put options.node.exec in front of mocha only, without options.node.opts", () => {
            const { args, nyc, mocha } = argsFor( EXEC );
            expect( args[ mocha - 1 ]).to.be( EXEC );
            expect( args.filter(( arg ) => arg === EXEC )).to.have.length( 1 );
            expect( args.slice( 0, nyc )).to.eql([ "--expose-gc" ]);
            expect( args.lastIndexOf( "--expose-gc" )).to.be( 0 );
        });

        [ undefined, null, false ].forEach(( exec ) => {
          it( `should put no Node.js in front of mocha if options.node.exec is ${ exec }`, () => {
              const { args, mocha } = argsFor( exec );
              expect( args ).not.to.contain( process.execPath );
              expect( args[ mocha - 1 ]).to.be( process.cwd()); // the value of '--cwd', the last option of nyc here
          });
        });
      });
      describe( "Testing option 'cwd' (#137)", () => {
        const PROJECT  = process.cwd();
        const FILES    = [ "packages/a/test/one.spec.js", "packages/a/test/two.spec.js" ];
        const ABSOLUTE = FILES.map(( file ) => path.join( PROJECT, file ));

        // returns the value of '--cwd', the test files and the option after the call
        const argsFor  = ( cwd, filesSrc = FILES ) => {
          const opts     = options.getTaskOptions( env.task );
                opts.cwd = cwd;
          const { args } = builder.toArgsImpl( env.grunt, { filesSrc }, opts );
          expect( args.filter(( arg ) => arg === "--cwd" )).to.have.length( 1 );
          return { nyccwd: args[ args.indexOf( "--cwd" ) + 1 ],
                   files:  args.slice( args.indexOf( opts.mocha.exec ) + 1 ).slice( - filesSrc.length ),
                   cwd:    opts.cwd };
        };

        const INSIDE   = [ "test/one.spec.js", "test/two.spec.js" ];
        const OUTSIDE  = FILES.map(( file ) => `${ path.basename( PROJECT )}/${ file }` );
        [
          [ "packages/a",                            INSIDE  ],
          [ "./packages/a/",                         INSIDE  ],
          [ path.join( PROJECT, "packages", "a" ),   INSIDE  ],
          [ "..",                                    OUTSIDE ],
          [ "packages/b",                            INSIDE.map(( file ) => `../a/${ file }` )]
        ].forEach(([ cwd, expected ]) => {
          const name = path.isAbsolute( cwd ) ? "an absolute path" : `'${ cwd }'`;
          it( `should pass an absolute path to nyc and the test files relative to it if options.cwd is ${ name } (#169)`, () => {
              const result = argsFor( cwd );
              expect( result.nyccwd ).to.be( path.resolve( PROJECT, cwd ));
              expect( result.files  ).to.eql( expected );
          });
        });

        it( "should put './' in front of a test file that starts with '-', which mocha would read as an option (#169)", () => {
            const files = [ "packages/a/-one.spec.js", "packages/a/--two.spec.js", "packages/a/-dir/three.spec.js", "packages/a/a-b.spec.js" ];
            expect( argsFor( "packages/a", files ).files ).to.eql(
              [ "./-one.spec.js", "./--two.spec.js", "./-dir/three.spec.js", "a-b.spec.js" ]);
        });

        it( "should not change test files with an absolute path if options.cwd is another directory", () => {
            expect( argsFor( "packages/a", ABSOLUTE ).files ).to.eql( ABSOLUTE );
        });

        it( "should not change options.cwd, which the messages of the task name", () => {
            expect( argsFor( "packages/a" ).cwd ).to.be( "packages/a" );
        });

        [ ".", "./", PROJECT, undefined, null ].forEach(( cwd ) => {
          const name = cwd === PROJECT ? "the project directory" : `${ cwd }`;
          it( `should pass the test files unchanged if options.cwd is ${ name }`, () => {
              const result = argsFor( cwd );
              expect( result.nyccwd ).to.be( PROJECT );
              expect( result.files  ).to.eql( FILES );
          });
        });
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.dryrun = true)", () => {
          const opts        = options.getTaskOptions( env.task );
                opts.dryrun = true;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--dryrun" )).not.to.be.ok(); // gibt's net! :)
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.exec set)", () => {
          const opts          = options.getTaskOptions( env.task );
                opts.nyc.exec = ".../somewhere/nyc";
          expect(() => {
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value );
            expect( value ).to.be.an( "object" );
            // without options of node, the path of nyc comes first
            expect( value.args[ 0 ]).to.be( ".../somewhere/nyc" );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.requires = [ ])", () => {
          const opts              = options.getTaskOptions( env.task );
                opts.nyc.requires = [ "require-test" ];
          expect(() => {
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--require"    )).to.be.ok();
            expect( value.args.includes( "require-test" )).to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.excludes = [ ])", () => {
          const opts              = options.getTaskOptions( env.task );
                opts.nyc.excludes = [ "exclude-test" ];
          expect(() => {
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--exclude"    )).to.be.ok();
            expect( value.args.includes( "exclude-test" )).to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.includes = [ ])", () => {
          const opts              = options.getTaskOptions( env.task );
                opts.nyc.includes = [ "include-test" ];
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--include"    )).to.be.ok();
            expect( value.args.includes( "include-test" )).to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.extensions = [ ])", () => {
          const opts                = options.getTaskOptions( env.task );
                opts.nyc.extensions = [ "extension-test" ];
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--extension"    )).to.be.ok();
            expect( value.args.includes( "extension-test" )).to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.coverage.dir = false)", () => {
          const opts                  = options.getTaskOptions( env.task );
                opts.nyc.coverage.dir = false;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--report-dir" )).not.to.be.ok();
            expect( value.args.includes( path.join( process.cwd(), "coverage" ))).not.to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.coverage.dir = 'relative/path' )", () => {
          const spath                 = "relative/path";
          const opts                  = options.getTaskOptions( env.task );
                opts.nyc.coverage.dir = spath;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--report-dir"    )).to.be.ok();
            expect( value.args.includes( path.join( process.cwd(), spath ))).to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.coverage.dir = 'C:/absolute/path' )", () => {
          const spath                 = "/absolute/path";
          const opts                  = options.getTaskOptions( env.task );
                opts.nyc.coverage.dir = spath;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts )
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--report-dir"    )).to.be.ok();
            expect( value.args.includes( path.resolve( spath ))).to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.coverage.reporter = false)", () => {
          const opts                       = options.getTaskOptions( env.task );
                opts.nyc.coverage.reporter = false;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--reporter" )).not.to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.coverage.reporter = [ 'text' ])", () => {
          const reporter                   = "text";
          const opts                       = options.getTaskOptions( env.task );
                opts.nyc.coverage.reporter = [ reporter ];
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--reporter" )).to.be.ok();
            expect( value.args.includes( "text"       )).to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.coverage.check = true)", () => {
          const opts                    = options.getTaskOptions( env.task );
                opts.nyc.coverage.check = true;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--check-coverage" )).to.be.ok();
            expect( value.args[ value.args.indexOf( "--check-coverage" ) + 1 ]).to.be( "true" );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.coverage.perfile = true)", () => {
          const opts                      = options.getTaskOptions( env.task );
                opts.nyc.coverage.check   = true;
                opts.nyc.coverage.perfile = true;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--check-coverage" )).to.be.ok();
            expect( value.args.includes( "--per-file" )).to.be.ok();
            expect( value.args[ value.args.indexOf( "--per-file" ) + 1 ]).to.be( "true" );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.coverage.branches = 90)", () => {
          const opts                       = options.getTaskOptions( env.task );
                opts.nyc.coverage.check    = true;
                opts.nyc.coverage.branches = 90;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--check-coverage" )).to.be.ok();
            expect( value.args.includes( "--branches" )).to.be.ok();
            expect( value.args[ value.args.indexOf( "--branches" ) + 1 ]).to.be( 90 );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.coverage.functions = 90)", () => {
          const opts                        = options.getTaskOptions( env.task );
                opts.nyc.coverage.check     = true;
                opts.nyc.coverage.functions = 90;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--check-coverage" )).to.be.ok();
            expect( value.args.includes( "--functions" )).to.be.ok();
            expect( value.args[ value.args.indexOf( "--functions" ) + 1 ]).to.be( 90 );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.coverage.lines = 90)", () => {
          const opts                    = options.getTaskOptions( env.task );
                opts.nyc.coverage.check = true;
                opts.nyc.coverage.lines = 90;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--check-coverage" )).to.be.ok();
            expect( value.args.includes( "--lines" )).to.be.ok();
            expect( value.args[ value.args.indexOf( "--lines" ) + 1 ]).to.be( 90 );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.coverage.statements = 90)", () => {
          const opts                         = options.getTaskOptions( env.task );
                opts.nyc.coverage.check      = true;
                opts.nyc.coverage.statements = 90;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--check-coverage" )).to.be.ok();
            expect( value.args.includes( "--statements" )).to.be.ok();
            expect( value.args[ value.args.indexOf( "--statements" ) + 1 ]).to.be( 90 );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      [ "branches", "functions", "lines", "statements" ].forEach(( name ) => {
        it( `should pass 0 for options.nyc.coverage.${ name } to nyc`, () => {
            const opts                        = options.getTaskOptions( env.task );
                  opts.nyc.coverage.check     = true;
                  opts.nyc.coverage[ name ]   = 0;
            const { args }                    = builder.toArgsImpl( env.grunt, env.task, opts );
            expect( args[ args.indexOf( `--${ name }` ) + 1 ]).to.be( 0 );
        });
      });
      it( "should pass 0 for options.mocha.timeout to mocha", () => {
          const opts               = options.getTaskOptions( env.task );
                opts.mocha.timeout = 0;
          const { args }           = builder.toArgsImpl( env.grunt, env.task, opts );
          expect( args[ args.indexOf( "--timeout" ) + 1 ]).to.be( 0 );
      });
      it( "should pass '--all' to nyc, before the path of mocha, if options.nyc.all is true", () => {
          const opts         = options.getTaskOptions( env.task );
                opts.nyc.all = true;
          const { args }     = builder.toArgsImpl( env.grunt, env.task, opts );
          expect( args.filter(( arg ) => arg === "--all" ).length ).to.be( 1 );
          expect( args.indexOf( "--all" )).to.be.greaterThan( args.indexOf( opts.nyc.exec   ));
          expect( args.indexOf( "--all" )).to.be.lessThan(    args.indexOf( opts.mocha.exec ));
      });
      it( "should pass '--all' with the value 'true', so that nyc does not take the path of mocha for it (#171)", () => {
          const opts         = options.getTaskOptions( env.task );
                opts.nyc.all = true;
          const { args }     = builder.toArgsImpl( env.grunt, env.task, opts );
          expect( args[ args.indexOf( "--all" ) + 1 ]).to.be( "true" );
      });
      [ false, undefined, null ].forEach(( all ) => {
        it( `should not pass '--all' to nyc if options.nyc.all is ${ all }`, () => {
            const opts         = options.getTaskOptions( env.task );
                  opts.nyc.all = all;
            const { args }     = builder.toArgsImpl( env.grunt, env.task, opts );
            expect( args.includes( "--all" )).not.to.be.ok();
        });
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.clean = undefined)", () => {
          const clean          = undefined;
          const opts           = options.getTaskOptions( env.task );
                opts.nyc.clean = clean;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--clean" )).not.to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.clean = true)", () => {
          const clean          = true;
          const opts           = options.getTaskOptions( env.task );
                opts.nyc.clean = clean;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--clean" )).to.be.ok();
            expect( value.args[ value.args.indexOf( "--clean" ) + 1 ]).to.be( "true" );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.clean = false)", () => {
          const clean          = false;
          const opts           = options.getTaskOptions( env.task );
                opts.nyc.clean = clean;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--clean" )).to.be.ok();
            expect( value.args[ value.args.indexOf( "--clean" ) + 1 ]).to.be( "false" );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.sourcemap.create = undefined)", () => {
          const  opts = options.getTaskOptions( env.task );
          delete opts.nyc.sourcemap.create;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--produce-source-map" )).not.to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.sourcemap.create = true)", () => {
          const opts                      = options.getTaskOptions( env.task );
                opts.nyc.sourcemap.create = true;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--produce-source-map" )).to.be.ok();
            expect( value.args[ value.args.indexOf( "--produce-source-map" ) + 1 ]).to.be( "true" );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.sourcemap.create = false)", () => {
          const opts                      = options.getTaskOptions( env.task );
                opts.nyc.sourcemap.create = false;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--produce-source-map" )).to.be.ok();
            expect( value.args[ value.args.indexOf( "--produce-source-map" ) + 1 ]).to.be( "false" );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.sourcemap.use = undefined)", () => {
          const  opts = options.getTaskOptions( env.task );
          delete opts.nyc.sourcemap.use;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--source-map" )).not.to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.sourcemap.use = true)", () => {
          const opts                   = options.getTaskOptions( env.task );
                opts.nyc.sourcemap.use = true;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--source-map" )).to.be.ok();
            expect( value.args[ value.args.indexOf( "--source-map" ) + 1 ]).to.be( "true" );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.sourcemap.use = false)", () => {
          const opts                   = options.getTaskOptions( env.task );
                opts.nyc.sourcemap.use = false;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--source-map" )).to.be.ok();
            expect( value.args[ value.args.indexOf( "--source-map" ) + 1 ]).to.be( "false" );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.opts = [ ... ])", () => {
          const opt           = "--just-another-nyc-opt";
          const opts          = options.getTaskOptions( env.task );
                opts.nyc.opts = [ opt ];
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( opt )).to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.tmp = 'some/dir')", () => {
          const spath         = "some/dir"
          const opts          = options.getTaskOptions( env.task );
                opts.nyc.temp = spath;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--temp-dir" )).to.be.ok();
            expect( value.args.includes( path.join( process.cwd(), spath ))).to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.nyc.tmp = 'C:/absolute/dir')", () => {
          const spath         = "/absolute/dir";
          const opts          = options.getTaskOptions( env.task );
                opts.nyc.temp = spath;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--temp-dir" )).to.be.ok();
            expect( value.args.includes( path.resolve( spath ))).to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      /** / ########################################
       *
       *  mocha properties
       *
       */// ########################################
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.mocha.exec set)", () => {
          const opts            = options.getTaskOptions( env.task );
                opts.mocha.exec = ".../somewhere/mocha";
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value );
            expect( value ).to.be.an( "object" );
            // without options of mocha, only the test files follow the path of mocha
            expect( value.args[ value.args.length - env.task.filesSrc.length - 1 ]).to.be( ".../somewhere/mocha" );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.mocha.bail = false)", () => {
          const bail            = false;
          const opts            = options.getTaskOptions( env.task );
                opts.mocha.bail = bail;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--no-bail" )).to.be.ok();
            expect( value.args.includes( "--bail"    )).not.to.be.ok();
            expect( value.args.includes( "false"     )).not.to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.mocha.bail = true)", () => {
          const bail            = true;
          const opts            = options.getTaskOptions( env.task );
                opts.mocha.bail = bail;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--bail"    )).to.be.ok();
            expect( value.args.includes( "--no-bail" )).not.to.be.ok();
            expect( value.args.includes( "true"      )).not.to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.mocha.exit = false)", () => {
          const exit            = false;
          const opts            = options.getTaskOptions( env.task );
                opts.mocha.exit = exit;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--exit" )).not.to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.mocha.exit = true)", () => {
          const exit            = true;
          const opts            = options.getTaskOptions( env.task );
                opts.mocha.exit = exit;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--exit" )).to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.mocha.timeout = 30000)", () => {
          const timeout            = 30000;
          const opts               = options.getTaskOptions( env.task );
                opts.mocha.timeout = timeout;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--timeout" )).to.be.ok();
            expect( value.args.includes( timeout )).to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.mocha.ui = 'blubb')", () => {
          const ui            = "blubb";
          const opts          = options.getTaskOptions( env.task );
                opts.mocha.ui = ui;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--ui" )).to.be.ok();
            expect( value.args.includes( ui )).to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.mocha.color = true)", () => {
          const opts             = options.getTaskOptions( env.task );
                opts.mocha.color = true;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--color" )).to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.mocha.recursive = true)", () => {
          const opts                 = options.getTaskOptions( env.task );
                opts.mocha.recursive = true;
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( "--recursive" )).to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be callable with parameters 'grunt' {grunt}, 'task' {task}, 'options' {object} and resolve (options.mocha.opts = [ ])", () => {
          const option          = "--some-mocha-option";
          const opts            = options.getTaskOptions( env.task );
                opts.mocha.opts = [ option ];
          expect(() => { 
            const value = builder.toArgsImpl( env.grunt, env.task, opts );
            // console.log( value.args );
            expect( value ).to.be.an( "object" );
            expect( value.args.includes( option )).to.be.ok();
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
    });
  });
});
