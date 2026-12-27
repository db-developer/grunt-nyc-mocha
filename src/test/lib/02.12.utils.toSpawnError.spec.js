/**
 *  src/test/lib/02.12.utils.toSpawnError.spec.js: grunt-nyc-mocha
 *
 *  Tests of the function 'toSpawnError' of the module 'lib/utils'.
 *
 *  Covers:
 *  - the parameters 'error' and 'cwd' with null and undefined
 *  - a working directory that does not exist, is a file, or exists
 *  - errors that do not come from the operating system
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
const path   = require( "node:path" );

const utils  = require( "../../lib/utils" );

describe( "02.12.utils.toSpawnError.spec.js", function () {
  const missing = path.join( __dirname, "does-not-exist" );

  // the error Node.js reports if a process cannot be started
  function spawnerror() {
    return Object.assign( new Error( "spawn node ENOENT" ), { code: "ENOENT", syscall: "spawn node" });
  }

  describe( "Testing exports of module 'lib/utils'", function () {
    it( "Function 'toSpawnError' should exist (#123)", function () {
        expect( utils.toSpawnError ).not.to.be( undefined  );
        expect( utils.toSpawnError ).not.to.be( null       );
        expect( utils.toSpawnError ).to.be.a(   "function" );
    });
  });

  describe( "Testing parameters of function 'toSpawnError' (null/undefined)", function () {
    [ undefined, null ].forEach( function ( value ) {
      it( `should throw a TypeError if 'error' is ${ value } (#123)`, function () {
          expect( function () { utils.toSpawnError( value, missing ); }).to.throwException( function ( error ) {
            expect( error ).to.be.a( TypeError );
          });
      });
      it( `should return 'error' unchanged if 'cwd' is ${ value } (#123)`, function () {
          const error = spawnerror();
          expect( utils.toSpawnError( error, value )).to.be( error );
      });
    });
  });

  describe( "Testing function 'toSpawnError'", function () {
    it( "should name a working directory that does not exist (#123)", function () {
        const error = spawnerror();
        const value = utils.toSpawnError( error, missing );
        expect( value         ).to.be.an( Error );
        expect( value.message ).to.be( `cwd: '${ missing }' does not exist` );
        expect( value.cause   ).to.be( error );
    });
    it( "should name a working directory that is a file (#123)", function () {
        const error = spawnerror();
        const value = utils.toSpawnError( error, __filename );
        expect( value         ).to.be.an( Error );
        expect( value.message ).to.be( `cwd: '${ __filename }' is not a directory` );
        expect( value.cause   ).to.be( error );
    });
    it( "should return 'error' unchanged if the working directory exists (#123)", function () {
        const error = spawnerror();
        expect( utils.toSpawnError( error, __dirname )).to.be( error );
    });
    it( "should return an error unchanged that does not come from the operating system (#123)", function () {
        const error = new TypeError( "invalid argument" );
        expect( utils.toSpawnError( error, missing )).to.be( error );
    });
  });
});
