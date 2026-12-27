/**
 *  src/test/lib/02.06.utils.resolveFirst.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/utils.js'.
 *
 *  Covers:
 *  - exports
 *  - parameters of function 'resolveFirst' (null/undefined)
 *  - function 'resolveFirst'
 *
 *//*
 *  Issues:
 *  - #3 Mocha 12 is not found: bin/_mocha no longer exists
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

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/utils.js'`, () => {
  const utils = require( "../../lib/utils" );

  // resolver stub: resolves only the specifiers listed in 'known'
  function resolver( known ) {
    return ( specifier ) => {
      if ( known.includes( specifier )) { return `/resolved/${ specifier }`; }
      const error = new Error( `Cannot find module '${ specifier }'` );
      error.code  = "MODULE_NOT_FOUND";
      throw error;
    };
  }

  describe( "Testing exports of module 'lib/utils'", () => {
    it( "Function 'resolveFirst' should exist", () => {
        expect( utils.resolveFirst ).not.to.be( undefined  );
        expect( utils.resolveFirst ).not.to.be( null       );
        expect( utils.resolveFirst ).to.be.a(   "function" );
    });
  });

  describe( "Testing parameters of function 'resolveFirst' (null/undefined)", () => {
    it( "should throw TypeError if 'specifiers' is undefined", () => {
        expect(() => { utils.resolveFirst( undefined ); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
        });
    });
    it( "should throw TypeError if 'specifiers' is null", () => {
        expect(() => { utils.resolveFirst( null ); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
        });
    });
    it( "should throw TypeError if 'specifiers' is an empty array", () => {
        expect(() => { utils.resolveFirst([ ]); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
        });
    });
    it( "should use 'require.resolve' if 'resolve' is undefined", () => {
        const value = utils.resolveFirst([ "expect.js" ], undefined );
        expect( value ).to.be( require.resolve( "expect.js" ));
    });
    it( "should use 'require.resolve' if 'resolve' is null", () => {
        const value = utils.resolveFirst([ "expect.js" ], null );
        expect( value ).to.be( require.resolve( "expect.js" ));
    });
  });

  describe( "Testing function 'resolveFirst' of module 'lib/utils'", () => {
    it( "should return the first specifier if it resolves", () => {
        const value = utils.resolveFirst([ "a", "b" ], resolver([ "a", "b" ]));
        expect( value ).to.be( "/resolved/a" );
    });
    it( "should fall back to the next specifier if the first does not resolve", () => {
        const value = utils.resolveFirst([ "a", "b" ], resolver([ "b" ]));
        expect( value ).to.be( "/resolved/b" );
    });
    it( "should throw the error of the last specifier if none resolves", () => {
        expect(() => { utils.resolveFirst([ "a", "b" ], resolver([ ])); }).to.throwException(( error ) => {
          expect( error ).to.be.an( Error );
          expect( error.code    ).to.be( "MODULE_NOT_FOUND" );
          expect( error.message ).to.be( "Cannot find module 'b'" );
        });
    });
  });
});
