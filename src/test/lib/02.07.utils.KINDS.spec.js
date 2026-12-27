/**
 *  src/test/lib/02.07.utils.KINDS.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/utils.js'.
 *
 *  Covers:
 *  - constant 'KINDS'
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
const { inspect } = require( "node:util" );

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/utils.js'`, () => {
  const utils     = require( "../../lib/utils" );
  const constants = require( "./00.00.constants" );

  before( function ( done ) {
    constants.env.then(() => { done(); })
                 .catch(( error ) => { done( error ); });
  });
  const VALID = {
    boolean:      [ true, false ],
    string:       [ "a", " ", "false" ],
    strings:      [ [ ], [ "a" ], [ "a", "" ]],
    percent:      [ 0, 0.5, 90, 100 ],
    milliseconds: [ 0, 1, 30000 ]
  };
  const INVALID = {
    boolean:      [ undefined, null, 0, 1, "", "true", "false", [ ], { }],
    string:       [ undefined, null, true, 0, 1, "", [ "a" ], { }],
    strings:      [ undefined, null, true, 0, "a", { }, [ 1 ], [ "a", null ], [ "a", undefined ], [[ "a" ]]],
    percent:      [ undefined, null, true, -1, 100.1, NaN, Infinity, "", "90", [ 90 ], { }],
    milliseconds: [ undefined, null, true, -1, NaN, Infinity, "", "2000", "2s", [ 1 ], { }]
  };

  describe( "Testing constant 'KINDS' of module 'lib/utils'", () => {
    it( "should define exactly the expected kinds", () => {
        expect( Object.keys( utils.KINDS ).sort()).to.eql( Object.keys( VALID ).sort());
    });
    Object.keys( VALID ).forEach(( kind ) => {
      it( `should name the valid values of kind '${ kind }'`, () => {
          expect( utils.KINDS[ kind ].expected ).to.be.a( "string" );
          expect( utils.KINDS[ kind ].expected ).not.to.be.empty();
      });
      VALID[ kind ].forEach(( value ) => {
        it( `should accept ${ inspect( value )} for kind '${ kind }'`, () => {
            expect( utils.KINDS[ kind ].test( value )).to.be( true );
        });
      });
      INVALID[ kind ].forEach(( value ) => {
        it( `should reject ${ inspect( value )} for kind '${ kind }'`, () => {
            expect( utils.KINDS[ kind ].test( value )).to.be( false );
        });
      });
    });
  });
});
