/**
 *  src/test/lib/30.00.tasks.nycmocha.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/tasks/nycmocha.js'.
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

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/tasks/nycmocha.js'`, () => {
  const tasks     = require( "../../lib/tasks/nycmocha" );
  const constants = require( "./00.00.constants" );

  before( function ( done ) {
    constants.env.then(() => { done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing exports of module 'lib/tasks/nycmocha'", () => {
    it( "Function 'getMissingMessage' should exist", () => {
        expect( tasks.getMissingMessage ).not.to.be( undefined  );
        expect( tasks.getMissingMessage ).not.to.be( null       );
        expect( tasks.getMissingMessage ).to.be.a(   "function" );
    });
    it( "Function 'execute' should exist", () => {
        expect( tasks.execute           ).not.to.be( undefined  );
        expect( tasks.execute           ).not.to.be( null       );
        expect( tasks.execute           ).to.be.a(   "function" );
    });
    it( "Function 'spawn' should exist", () => {
        expect( tasks.spawn            ).not.to.be( undefined  );
        expect( tasks.spawn            ).not.to.be( null       );
        expect( tasks.spawn            ).to.be.a(   "function" );
    });
    it( "Function 'runTask' should exist", () => {
        expect( tasks.runTask          ).not.to.be( undefined  );
        expect( tasks.runTask          ).not.to.be( null       );
        expect( tasks.runTask          ).to.be.a(   "function" );
    });
  });
});