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

  describe( "Testing exports of module 'lib/utils'", () => {
    it( "Function 'getNYCPath' should exist", () => {
        expect( utils.getNYCPath      ).not.to.be( undefined  );
        expect( utils.getNYCPath      ).not.to.be( null       );
        expect( utils.getNYCPath      ).to.be.a(   "function" );
    });
  });
  describe( "Testing function 'getNYCPath' of module 'lib/utils'", () => {
    it( "should be callable without parameters", () => {
        expect(() => { utils.getNYCPath(); }).not.to.throwException();
    });
    it( "should return a path {string}", () => {
        const value = utils.getNYCPath();
        expect( value ).to.be.a( "string" );
    });
    it( "should use 'require.resolve' if 'resolve' is null (#124)", () => {
        expect( utils.getNYCPath( null )).to.be( utils.getNYCPath());
    });
    it( "should throw an error that names the missing peer dependency (#124)", () => {
        const cause   = new Error( "Cannot find module" );
        const resolve = () => { throw cause; };
        expect(() => { utils.getNYCPath( resolve ); }).to.throwException(( error ) => {
          expect( error         ).to.be.an( Error );
          expect( error.message ).to.be( "NYC peer dependency missing.  Please \"npm install nyc\"" );
          expect( error.cause   ).to.be( cause );
        });
    });
  });
});
