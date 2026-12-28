/**
 *  src/test/lib/01.00.constants.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/constants.js'.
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

const expect = require( "expect.js"   );
const path   = require( "node:path" );

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/constants.js'`, () => {
  const constants = require( "../../lib/constants" );

  before( function ( done ) {
    const constants = require( "./00.00.constants" );
    constants.env.then(() => { done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing exports of module 'lib/constants'", () => {
    it( "Constant 'TASKNAME' should exist", () => {
        expect( constants.TASKNAME ).not.to.be( undefined );
        expect( constants.TASKNAME ).not.to.be( null      );
        expect( constants.TASKNAME ).to.be.a(   "string"  );
        const expected = "nyc_mocha";
        expect( constants.TASKNAME ).to.be( expected );
    });
    it( "Constant 'TASKDESCRIPTION' should exist", () => {
        expect( constants.TASKDESCRIPTION ).not.to.be( undefined );
        expect( constants.TASKDESCRIPTION ).not.to.be( null      );
        expect( constants.TASKDESCRIPTION ).to.be.a(   "string"  );
        const expected = "Generate coverage reports with nyc from mocha testruns";
        expect( constants.TASKDESCRIPTION ).to.be( expected );
    });
  });
});

