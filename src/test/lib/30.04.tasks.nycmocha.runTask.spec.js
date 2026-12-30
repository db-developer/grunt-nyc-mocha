/**
 *  src/test/lib/30.04.tasks.nycmocha.runTask.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/tasks/nycmocha.js'.
 *
 *  Covers:
 *  - exports
 *  - function 'runTask'
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #59 test: drop the pre-Node-16 error message and comment out console output in the tests
 *  - #125 test: correct test titles, replace the async hooks and run the README examples
 *  - #126 docs: unify the file headers and remove outdated comments
 *  - #148 feat!: make the task fail if the patterns in src match no file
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
  const nycmocha  = require( "../../lib/tasks/nycmocha" );
  const constants = require( "./00.00.constants" );

  let env;
  before( function ( done ) {
    constants.env.then(( value ) => { env = value; done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing exports of module 'lib/tasks/nycmocha'", () => {
    it( "Function 'runTask' should exist", () => {
        expect( nycmocha.runTask ).not.to.be( undefined  );
        expect( nycmocha.runTask ).not.to.be( null       );
        expect( nycmocha.runTask ).to.be.a(   "function" );
    });
  });

  describe( "Testing function 'runTask' of module 'lib/tasks/nycmocha'", () => {
    for ( const dryrun of [ false, true ]) {
      it( `should reject without starting nyc or printing the command line if no file matches (dryrun: ${ dryrun }, #148)`, ( done ) => {
          const calls = [ ];
          const log   = { ok: ( line ) => { calls.push( line ); }};
          const stub  = { log, verbose: log,
                          util: { spawn: () => { calls.push( "spawn" ); throw new Error( "Unexpected spawn" ); }}};
          const task  = { data: { src: "missing/*.js" }, filesSrc: [ ], options: () => ({ dryrun }) };
          nycmocha.runTask( stub, task )
                  .then(() => { done( new Error( "Should be rejected!" )); },
                        ( error ) => {
                          expect( error ).to.be.an( Error );
                          expect( error.message ).to.be( "no file matches 'missing/*.js' in 'src'." );
                          expect( calls ).to.eql([ ]);
                          done();
                  })
                  .catch(( error ) => { done( error ); });
      });
    }

    it( "should be callable without parameters but get rejected", ( done ) => {
        const errmsg = "Function 'toArgs': missing parameter 'task'.";
        expect(() => { nycmocha.runTask()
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
    it( "should be callable with parameter 'task' {task} and get rejected", ( done ) => {
        const errmsg = "Function 'toArgsImpl': missing parameter 'grunt'.";
        expect(() => { nycmocha.runTask( undefined, env.task )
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
    it( "should be callable with parameters 'grunt' {grunt} and 'task' {task} and resolve", ( done ) => {
        const val = "success";
        const fn  = nycmocha.execute;
        nycmocha.execute = () => { return val };

        expect(() => { nycmocha.runTask( env.grunt, env.task )
                               .then(( value ) => {
                                       // console.log( value );
                                       expect( value ).to.be( val );
                                       nycmocha.execute = fn;
                                       done();
                                })
                               .catch(( error ) => { done( error ); });
                     }).not.to.throwException(/* ( error ) => { console.log( error )} */);
    });
  });
});