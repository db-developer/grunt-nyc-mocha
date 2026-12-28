/**
 *  src/test/lib/30.02.tasks.nycmocha.spawn.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/tasks/nycmocha.js'.
 *
 *  Covers:
 *  - exports
 *  - function 'spawn'
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #123 fix: a failed run does not name its cause, and a failed start ends Grunt
 *  - #125 test: correct test titles, replace the async hooks and run the README examples
 *  - #126 docs: unify the file headers and remove outdated comments
 *  - #135 test: check the exports of the index modules completely and correct a comment and a title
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

const { EventEmitter } = require( "node:events" );

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/tasks/nycmocha.js'`, () => {
  const nycmocha  = require( "../../lib/tasks/nycmocha" );
  const constants = require( "./00.00.constants" );

  let env;
  before( function ( done ) {
    constants.env.then(( value ) => { env = value; done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing exports of module 'lib/tasks/nycmocha'", () => {
    it( "Function 'spawn' should exist", () => {
        expect( nycmocha.spawn ).not.to.be( undefined  );
        expect( nycmocha.spawn ).not.to.be( null       );
        expect( nycmocha.spawn ).to.be.a(   "function" );
    });
  });

  describe( "Testing function 'spawn' of module 'lib/tasks/nycmocha'", () => {
    it( "should get rejected", ( done ) => {
        const errmsg = "successfully rejected";
        const grunt  = {
          util: {
            spawn: ( args, callback ) => { callback( new Error( errmsg ))}
          }
        };
        expect(() => { nycmocha.spawn( grunt, env.task )
                               .then(( value ) => { done( new Error( "Should be rejected!" )); },
                                     ( error ) => {
                                       // console.log( error );
                                       expect( error ).to.be.an( Error );
                                       expect( error.message ).to.be( errmsg );
                                       done();
                                })
                               .catch(( error ) => { done( error ); });
                     }).not.to.throwException();
    });
    it( "should resolve", ( done ) => {
        const result = "mocked result";
        const grunt  = {
          util: {
            spawn: ( args, callback ) => { callback( undefined, result )}
          }
        };
        expect(() => { nycmocha.spawn( grunt, env.task, {})
                               .then(( value ) => {
                                       // console.log( value );
                                       expect( value.result ).to.be( result );
                                       done();
                                })
                               .catch(( error ) => { done( error ); });
                     }).not.to.throwException();
    });
    // stub of grunt.util.spawn: returns 'child' and calls back in a later step, as Grunt does
    function gruntstub( child, error ) {
      return { util: { spawn: ( args, callback ) => { setImmediate(() => { callback( error ); }); return child; }}};
    }

    // calls spawn, expects a rejection and checks its error
    function rejects( grunt, opts, check, done ) {
      nycmocha.spawn( grunt, env.task, { }, "node", [ ], opts )
              .then(() => { throw new Error( "Should be rejected!" ); },
                    ( error ) => { check( error ); })
              .then(() => { done(); })
              .catch(( error ) => { done( error ); });
    }

    it( "should not be an async function (#123)", () => {
        expect( nycmocha.spawn.constructor.name ).to.be( "Function" );
    });
    it( "should name the exit code of a failed run (#123)", ( done ) => {
        const cause = new Error( "" );
        const child = Object.assign( new EventEmitter(), { exitCode: 2, signalCode: null });
        rejects( gruntstub( child, cause ), { cwd: __dirname }, ( error ) => {
          expect( error.message ).to.be( "'nyc mocha' failed with exit code 2" );
          expect( error.cause   ).to.be( cause );
        }, done );
    });
    it( "should name the signal that ended the run (#123)", ( done ) => {
        const child = Object.assign( new EventEmitter(), { exitCode: null, signalCode: "SIGTERM" });
        rejects( gruntstub( child, new Error( "" )), { cwd: __dirname }, ( error ) => {
          expect( error.message ).to.be( "'nyc mocha' was ended by signal SIGTERM" );
        }, done );
    });
    it( "should get rejected if the process reports the event 'error' (#123)", ( done ) => {
        const cause = Object.assign( new Error( "spawn node ENOENT" ), { syscall: "spawn node" });
        const cwd   = path.join( __dirname, "does-not-exist" );
        const child = new EventEmitter();
        const grunt = { util: { spawn: () => { setImmediate(() => { child.emit( "error", cause ); }); return child; }}};
        rejects( grunt, { cwd }, ( error ) => {
          expect( error.message ).to.be( `cwd: '${ cwd }' does not exist` );
          expect( error.cause   ).to.be( cause );
        }, done );
    });
    it( "should get rejected if the start of the process throws (#123)", ( done ) => {
        const cause = Object.assign( new Error( "spawn ENOTDIR" ), { syscall: "spawn" });
        const grunt = { util: { spawn: () => { throw cause; }}};
        rejects( grunt, { cwd: __filename }, ( error ) => {
          expect( error.message ).to.be( `cwd: '${ __filename }' is not a directory` );
          expect( error.cause   ).to.be( cause );
        }, done );
    });
  });
});
