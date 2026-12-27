/**
 *  src/test/lib/02.03.utils.getNYCPath.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/utils.js'.
 *
 *  Covers:
 *  - exports
 *  - function 'getNYCPath'
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #5 Lint the whole code base with separate ESLint config sections
 *  - #124 test: check the coverage per file and test the messages for a missing mocha or nyc
 *  - #125 test: correct test titles, replace the async hooks and run the README examples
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
  const utils     = require( "../../lib/utils" );
  const constants = require( "./00.00.constants" );

  before( function ( done ) {
    constants.env.then(() => { done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing exports of module 'lib/utils'", () => {
    it( "Function 'getNYCPath' should exist", () => {
        expect( utils.getNYCPath      ).not.to.be( undefined  );
        expect( utils.getNYCPath      ).not.to.be( null       );
        expect( utils.getNYCPath      ).to.be.a(   "function" );
    });
  });
  describe( "Testing function 'getNYCPath' of module 'lib/utils'", () => {
    it( "should be callable without parameters", () => {
        expect(() => { utils.getNYCPath(); }).not.to.throwException();
    });
    it( "should return a path {string}", () => {
        const value = utils.getNYCPath();
        expect( value ).to.be.a( "string" );
    });
    it( "should use 'require.resolve' if 'resolve' is null (#124)", () => {
        expect( utils.getNYCPath( null )).to.be( utils.getNYCPath());
    });
    it( "should throw an error that names the missing peer dependency (#124)", () => {
        const cause   = new Error( "Cannot find module" );
        const resolve = () => { throw cause; };
        expect(() => { utils.getNYCPath( resolve ); }).to.throwException(( error ) => {
          expect( error         ).to.be.an( Error );
          expect( error.message ).to.be( "NYC peer dependency missing.  Please \"npm install nyc\"" );
          expect( error.cause   ).to.be( cause );
        });
    });
  });
});
