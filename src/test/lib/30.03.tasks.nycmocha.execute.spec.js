/**
 *  src/test/lib/30.03.tasks.nycmocha.execute.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/tasks/nycmocha.js'.
 *
 *  Covers:
 *  - exports
 *  - function 'execute'
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #5 Lint the whole code base with separate ESLint config sections
 *  - #59 test: drop the pre-Node-16 error message and comment out console output in the tests
 *  - #125 test: correct test titles, replace the async hooks and run the README examples
 *  - #126 docs: unify the file headers and remove outdated comments
 *  - #139 test: some tests check the presence of an option, but not its value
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

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/tasks/nycmocha.js'`, () => {
  const options   = require( "../../lib/options" );
  const nycmocha  = require( "../../lib/tasks/nycmocha" );
  const constants = require( "./00.00.constants" );

  let env;
  before( function ( done ) {
    constants.env.then(( value ) => { env = value; done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing exports of module 'lib/tasks/nycmocha'", () => {
    it( "Function 'execute' should exist", () => {
        expect( nycmocha.execute ).not.to.be( undefined  );
        expect( nycmocha.execute ).not.to.be( null       );
        expect( nycmocha.execute ).to.be.a(   "function" );
    });
  });

  describe( "Testing function 'execute' of module 'lib/tasks/nycmocha'", () => {
    it( "should be callable without parameters but get rejected", ( done ) => {
        const errmsg = "execute: Missing property 'obj.args'.";
        expect(() => { nycmocha.execute()
                               .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                     ( error ) => {
                                       // console.log( error );
                                       expect( error ).to.be.an( Error );
                                       expect( error.message ).to.be( errmsg );
                                       done();
                                })
                               .catch(( error ) => { done( error ); });
                      }).not.to.throwException(/* ( error ) => { console.log( error )} */);
    });
    it( "should be callable without parameter 'obj' {object} but get rejected", ( done ) => {
        const args    = [ ];
        const errmsg  = "execute: Missing property 'obj.opts'.";
        expect(() => { nycmocha.execute( undefined, undefined, { args })
                               .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                     ( error ) => {
                                       // console.log( error );
                                       expect( error ).to.be.an( Error );
                                       expect( error.message ).to.be( errmsg );
                                       done();
                                })
                               .catch(( error ) => { done( error ); });
                      }).not.to.throwException(/* ( error ) => { console.log( error )} */);
    });
    it( "should be callable with parameters 'grunt' {grunt}, 'task' {task} and 'obj' {object} but get rejected (missing options.cwd)", ( done ) => {
        const obj    = options.toArgs( env.grunt, env.task );
        const errmsg = "execute: Missing property 'options.cwd'.";
        expect(() => { delete obj.opts.cwd;
                       nycmocha.execute( env.grunt, env.task, obj )
                               .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                     ( error ) => {
                                       // console.log( error );
                                       expect( error ).to.be.an( Error );
                                       expect( error.message ).to.be( errmsg );
                                       done();
                                })
                               .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.log( error )} */);
    });
    it( "should be callable with parameters 'grunt' {grunt}, 'task' {task} and 'obj' {object} but get rejected (missing options.node.exec and options.quiet = 'inherit'))", ( done ) => {
        const obj    = options.toArgs( env.grunt, env.task );
        const errmsg = "execute: Missing property 'options.node.exec'.";
        expect(() => { delete obj.opts.node.exec;
                       nycmocha.execute( env.grunt, env.task, obj )
                               .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                     ( error ) => {
                                       // console.log( error );
                                       expect( error ).to.be.an( Error );
                                       expect( error.message ).to.be( errmsg );
                                       done();
                                })
                               .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.log( error )} */);
    });
    it( "should be callable with parameters 'grunt' {grunt}, 'task' {task} and 'obj' {object} but get rejected (missing options.node.exec and options.quiet = 'ignore')", ( done ) => {
        const obj    = options.toArgs( env.grunt, env.task );
        const errmsg = "execute: Missing property 'options.node.exec'.";
        expect(() => { delete obj.opts.node.exec;
                       obj.opts.quiet = "ignore";
                       nycmocha.execute( env.grunt, env.task, obj )
                               .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                     ( error ) => {
                                       // console.log( error );
                                       expect( error ).to.be.an( Error );
                                       expect( error.message ).to.be( errmsg );
                                       done();
                                })
                               .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.log( error )} */);
    });
    it( "should be callable with parameters 'grunt' {grunt}, 'task' {task} and 'obj' {object} and otions.dryrun = {true}", ( done ) => {
        const obj    = options.toArgs( env.grunt, env.task );
        expect(() => { obj.opts.dryrun = true;
                       nycmocha.execute( env.grunt, env.task, obj )
                               .then(( value ) => {
                                       // console.log( value );
                                       done();
                                })
                               .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.log( error )} */);
    });
    it( "should be callable without parameters 'grunt' {grunt}, 'task' {task} and 'obj' {object} and resolve (options.quiet === true, dryrun)", ( done ) => {
        const obj      = options.toArgs( env.grunt, env.task );
        const fn       = nycmocha.spawn;
        const retval   = "mocked spawn";
        nycmocha.spawn = () => Promise.resolve( retval );
        expect(() => { obj.opts.quiet = true;
                       nycmocha.execute( env.grunt, env.task, obj )
                               .then(( value ) => {
                                       // console.log( value );
                                       expect( value ).to.be( retval );
                                       nycmocha.spawn = fn;
                                       done();
                                })
                               .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.log( error )} */);
    });
    [[ true, "ignore" ], [ false, "inherit" ], [ undefined, "inherit" ]].forEach(([ quiet, stdio ]) => {
      it( `should start the process with stdio '${ stdio }' if options.quiet is ${ quiet }`, ( done ) => {
          const obj      = options.toArgs( env.grunt, env.task );
          const fn       = nycmocha.spawn;
          let   opts;
          nycmocha.spawn = ( ...params ) => { opts = params[ 5 ]; return Promise.resolve( obj ); };
          obj.opts.quiet = quiet;
          nycmocha.execute( env.grunt, env.task, obj )
                  .finally(() => { nycmocha.spawn = fn; })
                  .then(() => {
                          expect( opts.stdio ).to.be( stdio );
                          done();
                   })
                  .catch(( error ) => { done( error ); });
      });
    });
  });
});