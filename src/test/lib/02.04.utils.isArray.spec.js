/**
 *  src/test/lib/02.04.utils.isArray.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/utils.js'.
 *
 *  Covers:
 *  - exports
 *  - function 'isArray'
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #5 Lint the whole code base with separate ESLint config sections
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
    it( "Function 'isArray' should exist", () => {
        expect( utils.isArray ).not.to.be( undefined  );
        expect( utils.isArray ).not.to.be( null       );
        expect( utils.isArray ).to.be.a(   "function" );
    });
  });

  describe( "Testing function 'isArray' of module 'lib/utils'", () => {
    it( "should not be callable without parameters", () => {
        expect(() => { utils.isArray(); }).to.throwException();
    });
    it( "should be callable with parameter 'value' {Array}", () => {
        expect(() => { utils.isArray([ ]); }).not.to.throwException();
    });
    it( "should be callable with parameters 'value' {Array} and 'name' {string}", () => {
        expect(() => { utils.isArray([ ], "name" ); }).not.to.throwException();
    });
  });
});
