/**
 *  src/test/lib/02.00.utils.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/utils.js'.
 *
 *  Covers:
 *  - exports
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #3 Mocha 12 is not found: bin/_mocha no longer exists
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

const expect = require( "expect.js"   );
const path   = require( "node:path" );

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/utils.js'`, () => {
  const utils     = require( "../../lib/utils" );
  const constants = require( "./00.00.constants" );

  before( function ( done ) {
    constants.env.then(() => { done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing exports of module 'lib/utils'", () => {
    it( "Function 'forEachOption' should exist", () => {
        expect( utils.forEachOption ).not.to.be( undefined  );
        expect( utils.forEachOption ).not.to.be( null       );
        expect( utils.forEachOption ).to.be.a(   "function" );
    });
    it( "Function 'getMochaPath' should exist", () => {
        expect( utils.getMochaPath  ).not.to.be( undefined  );
        expect( utils.getMochaPath  ).not.to.be( null       );
        expect( utils.getMochaPath  ).to.be.a(   "function" );
    });
    it( "Function 'getNYCPath' should exist", () => {
        expect( utils.getNYCPath    ).not.to.be( undefined  );
        expect( utils.getNYCPath    ).not.to.be( null       );
        expect( utils.getNYCPath    ).to.be.a(   "function" );
    });
    it( "Function 'isArray' should exist", () => {
        expect( utils.isArray       ).not.to.be( undefined  );
        expect( utils.isArray       ).not.to.be( null       );
        expect( utils.isArray       ).to.be.a(   "function" );
    });
    it( "Function 'isPlainObject' should exist", () => {
        expect( utils.isPlainObject ).not.to.be( undefined  );
        expect( utils.isPlainObject ).not.to.be( null       );
        expect( utils.isPlainObject ).to.be.a(   "function" );
    });
    it( "Function 'resolveFirst' should exist", () => {
        expect( utils.resolveFirst  ).not.to.be( undefined  );
        expect( utils.resolveFirst  ).not.to.be( null       );
        expect( utils.resolveFirst  ).to.be.a(   "function" );
    });
  });
});
