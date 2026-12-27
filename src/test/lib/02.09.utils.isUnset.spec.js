/**
 *  src/test/lib/02.09.utils.isUnset.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/utils.js'.
 *
 *  Covers:
 *  - function 'isUnset'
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
  describe( "Testing function 'isUnset' of module 'lib/utils'", () => {
    [ undefined, null ].forEach(( value ) => {
      it( `should return true for ${ value }`, () => {
          expect( utils.isUnset( value )).to.be( true );
      });
    });
    [ false, 0, "", NaN, [ ], { }].forEach(( value ) => {
      it( `should return false for ${ JSON.stringify( value )} (${ typeof value })`, () => {
          expect( utils.isUnset( value )).to.be( false );
      });
    });
  });
});
