/**
 *  src/test/lib/22.00.options.options.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/options/options.js'.
 *
 *  Covers:
 *  - exports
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

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/options/options.js'`, () => {
  const options   = require( "../../lib/options/options" );
  const constants = require( "./00.00.constants" );

  before( function ( done ) {
    constants.env.then(() => { done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing exports of module 'lib/options/options'", () => {
    it( "Function 'getOptions' should exist", () => {
        expect( options.getOptions     ).not.to.be( undefined  );
        expect( options.getOptions     ).not.to.be( null       );
        expect( options.getOptions     ).to.be.a(   "function" );
    });
    it( "Function 'getTaskOptions' should exist", () => {
        expect( options.getTaskOptions ).not.to.be( undefined  );
        expect( options.getTaskOptions ).not.to.be( null       );
        expect( options.getTaskOptions ).to.be.a(   "function" );
    });
  });
});
