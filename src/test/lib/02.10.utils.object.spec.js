/**
 *  src/test/lib/02.10.utils.object.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/utils.js'.
 *
 *  Covers:
 *  - function 'object'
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
  describe( "Testing function 'object' of module 'lib/utils'", () => {
    it( "should return a plain object itself", () => {
        const value = { a: 1 };
        expect( utils.object( value, "nyc" )).to.be( value );
    });
    [ undefined, null, false ].forEach(( value ) => {
      it( `should return an empty object for ${ value }`, () => {
          expect( utils.object( value, "nyc" )).to.eql({ });
      });
    });
    [ true, 0, 1, "", "text", [ ], new Date( 0 )].forEach(( value ) => {
      it( `should throw for ${ JSON.stringify( value )}`, () => {
          expect(() => { utils.object( value, "nyc" ); }).to.throwException(( error ) => {
            expect( error ).to.be.a( TypeError );
            expect( error.message ).to.contain( "Invalid value for option 'nyc': expected an object or false, got " );
          });
      });
    });
    [ undefined, null ].forEach(( name ) => {
      it( `should show ${ name } for parameter 'path' as text in the error`, () => {
          expect(() => { utils.object( true, name ); }).to.throwException( new RegExp( `option '${ name }'` ));
      });
    });
  });
});
