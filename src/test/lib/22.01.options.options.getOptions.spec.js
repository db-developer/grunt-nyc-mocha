/**
 *  src/test/lib/22.01.options.options.getOptions.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/options/options.js'.
 *
 *  Covers:
 *  - exports
 *  - function 'getOptions'
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #5 Lint the whole code base with separate ESLint config sections
 *  - #50 Check the option handling against the shared option rules
 *  - #95 docs: the option quiet is not documented
 *  - #111 feat!: invalid option values make the task fail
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
  });

  describe( "Testing function 'getOptions' of module 'lib/options/options'", () => {
    it( "should return an object", () => {
        const opts = options.getOptions();
        expect( opts ).not.to.be( undefined );
        expect( opts ).not.to.be( null      );
        expect( opts ).to.be.an(  "object"  );
    });

    it( "should return a new object on every call", () => {
        const opts1 = options.getOptions();
        const opts2 = options.getOptions();
        expect( opts1 ).not.to.be( opts2 );
    });

    it( "should contain all expected option properties", () => {
        const opts = options.getOptions();
        expect( opts ).to.have.key( "cwd"    );
        expect( opts ).to.have.key( "dryrun" );
        expect( opts ).to.have.key( "quiet"  );
    });

    it( "should contain exactly the expected number of properties", () => {
        const opts = options.getOptions();
        expect( Object.keys( opts ).length ).to.be( 3 );
    });

    it( "should not contain unexpected properties", () => {
        const opts  = options.getOptions();
        const expected = [ "cwd", "dryrun", "quiet" ];
        expect( Object.keys( opts ).sort()).to.eql( expected.sort());
    });

  });
});
