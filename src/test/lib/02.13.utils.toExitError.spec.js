/**
 *  src/test/lib/02.13.utils.toExitError.spec.js: grunt-nyc-mocha
 *
 *  Tests of the function 'toExitError' of the module 'lib/utils'.
 *
 *  Covers:
 *  - the parameters 'error' and 'child' with null and undefined
 *  - a process that ended with an exit code or by a signal
 *
 *//*
 *  Issues:
 *  - #123 fix: a failed run does not name its cause, and a failed start ends Grunt
 *  - #126 docs: unify the file headers and remove outdated comments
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

const utils  = require( "../../lib/utils" );

describe( "02.13.utils.toExitError.spec.js", function () {

  describe( "Testing exports of module 'lib/utils'", function () {
    it( "Function 'toExitError' should exist (#123)", function () {
        expect( utils.toExitError ).not.to.be( undefined  );
        expect( utils.toExitError ).not.to.be( null       );
        expect( utils.toExitError ).to.be.a(   "function" );
    });
  });

  describe( "Testing parameters of function 'toExitError' (null/undefined)", function () {
    [ undefined, null ].forEach( function ( value ) {
      it( `should return 'error' unchanged if 'child' is ${ value } (#123)`, function () {
          const error = new Error( "not found: node" );
          expect( utils.toExitError( error, value )).to.be( error );
      });
      it( `should keep ${ value } in 'cause' if 'error' is ${ value } (#123)`, function () {
          const result = utils.toExitError( value, { exitCode: 1, signalCode: null });
          expect( result       ).to.be.an( Error );
          expect( result.cause ).to.be( value );
      });
    });
  });

  describe( "Testing function 'toExitError'", function () {
    it( "should name the command and the exit code (#123)", function () {
        const error = new Error( "" );
        const value = utils.toExitError( error, { exitCode: 3, signalCode: null });
        expect( value         ).to.be.an( Error );
        expect( value.message ).to.be( "'nyc mocha' failed with exit code 3" );
        expect( value.cause   ).to.be( error );
    });
    it( "should name the command and the signal (#123)", function () {
        const error = new Error( "" );
        const value = utils.toExitError( error, { exitCode: null, signalCode: "SIGTERM" });
        expect( value         ).to.be.an( Error );
        expect( value.message ).to.be( "'nyc mocha' was ended by signal SIGTERM" );
        expect( value.cause   ).to.be( error );
    });
  });
});
