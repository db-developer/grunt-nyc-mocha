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
