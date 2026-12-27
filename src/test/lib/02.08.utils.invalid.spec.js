/**
 *  src/test/lib/02.08.utils.invalid.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/utils.js'.
 *
 *  Covers:
 *  - function 'invalid'
 *
 *//*
 *  Issues:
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

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/utils.js'`, () => {
  const utils     = require( "../../lib/utils" );
  const constants = require( "./00.00.constants" );

  before( function ( done ) {
    constants.env.then(() => { done(); })
                 .catch(( error ) => { done( error ); });
  });
  describe( "Testing function 'invalid' of module 'lib/utils'", () => {
    it( "should return a TypeError that names the option, the valid values and the value", () => {
        const error = utils.invalid( "mocha.color", "true or false", "false" );
        expect( error ).to.be.a( TypeError );
        expect( error.message ).to.be( "Invalid value for option 'mocha.color': expected true or false, got 'false'" );
    });
    [ undefined, null ].forEach(( value ) => {
      it( `should show ${ value } as text for every parameter`, () => {
          const error = utils.invalid( value, value, value );
          expect( error.message ).to.be( `Invalid value for option '${ value }': expected ${ value }, got ${ value }` );
      });
    });
  });
});
