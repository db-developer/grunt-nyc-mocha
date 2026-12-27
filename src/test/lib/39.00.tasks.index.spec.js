/**
 *  src/test/lib/39.00.tasks.index.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/tasks/index.js'.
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
 *  - #135 test: check the exports of the index modules completely and correct a comment and a title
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

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/tasks/index.js'`, () => {
  const tasks     = require( "../../lib/tasks" );
  const constants = require( "./00.00.constants" );

  before( function ( done ) {
    constants.env.then(() => { done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing exports of module 'lib/tasks'", () => {
    it( "Module should export exactly 'runTask' (#135)", () => {
        expect( Object.keys( tasks ).sort()).to.eql([ "runTask" ]);
    });
    it( "Function 'runTask' should exist", () => {
        expect( tasks.runTask ).not.to.be( undefined  );
        expect( tasks.runTask ).not.to.be( null       );
        expect( tasks.runTask ).to.be.a(   "function" );
    });
  });
});    