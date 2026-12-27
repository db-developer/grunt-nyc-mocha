/**
 *  src/test/lib/21.02.options.defaults.getNodeOptions.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/options/defaults.js'.
 *
 *  Covers:
 *  - exports
 *  - function 'getNodeOptions'
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #5 Lint the whole code base with separate ESLint config sections
 *  - #93 fix: the documented option node.opts has no effect, the code reads node.options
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
    it( "Function 'getNodeOptions' should exist", () => {
        expect( defaults.getNodeOptions ).not.to.be( undefined  );
        expect( defaults.getNodeOptions ).not.to.be( null       );
        expect( defaults.getNodeOptions ).to.be.a(   "function" );
    });
  });

  describe( "Testing function 'getNodeOptions' of module 'lib/options/defaults'", () => {
    it( "should return an object", () => {
        const options = defaults.getNodeOptions();
        expect( options ).not.to.be( undefined );
        expect( options ).not.to.be( null      );
        expect( options ).to.be.an(  "object"  );
    });

    it( "should return a new object on every call", () => {
        const options1 = defaults.getNodeOptions();
        const options2 = defaults.getNodeOptions();
        expect( options1 ).not.to.be( options2 );
    });

    it( "should contain all expected option properties", () => {
        const options = defaults.getNodeOptions();
        expect( options ).to.have.key( "opts" );
        expect( options ).to.have.key( "exec" );
    });

    it( "should not contain unexpected properties", () => {
        const options  = defaults.getNodeOptions();
        const expected = [
          "opts",
          "exec"
        ];
        expect( Object.keys( options ).sort()).to.eql( expected.sort());
    });

    it( "should contain exactly the expected number of properties", () => {
        const options = defaults.getNodeOptions();
        expect( Object.keys( options ).length).to.be( 2 );
    });

    it( "option 'opts' should default to false", () => {
        const options = defaults.getNodeOptions();
        expect( options.opts ).to.be( false );
    });

    it( "option 'exec' should default to false", () => {
        const options = defaults.getNodeOptions();
        expect( options.exec ).to.be( false );
    });

  });
});
