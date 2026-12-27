/**
 *  © 2026, slashlib.org.
 */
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
