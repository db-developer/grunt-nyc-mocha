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
