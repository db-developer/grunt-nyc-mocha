/**
 *  src/test/lib/21.00.options.defaults.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/options/defaults.js'.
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

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/options/defaults.js'`, () => {
  const defaults  = require( "../../lib/options/defaults" );
  const constants = require( "./00.00.constants" );

  before( function ( done ) {
    constants.env.then(() => { done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing exports of module 'lib/options/defaults'", () => {
    it( "Function 'getMochaOptions' should exist", () => {
        expect( defaults.getMochaOptions        ).not.to.be( undefined  );
        expect( defaults.getMochaOptions        ).not.to.be( null       );
        expect( defaults.getMochaOptions        ).to.be.a(   "function" );
    });
    it( "Function 'getNodeOptions' should exist", () => {
        expect( defaults.getNodeOptions         ).not.to.be( undefined  );
        expect( defaults.getNodeOptions         ).not.to.be( null       );
        expect( defaults.getNodeOptions         ).to.be.a(   "function" );
    });
    it( "Function 'getNYCCoverageOptions' should exist", () => {
        expect( defaults.getNYCCoverageOptions  ).not.to.be( undefined  );
        expect( defaults.getNYCCoverageOptions  ).not.to.be( null       );
        expect( defaults.getNYCCoverageOptions  ).to.be.a(   "function" );
    });
    it( "Function 'getNYCSourcemapOptions' should exist", () => {
        expect( defaults.getNYCSourcemapOptions ).not.to.be( undefined  );
        expect( defaults.getNYCSourcemapOptions ).not.to.be( null       );
        expect( defaults.getNYCSourcemapOptions ).to.be.a(   "function" );
    });
    it( "Function 'getNYCOptions' should exist", () => {
        expect( defaults.getNYCOptions          ).not.to.be( undefined  );
        expect( defaults.getNYCOptions          ).not.to.be( null       );
        expect( defaults.getNYCOptions          ).to.be.a(   "function" );
    });
  });
});
