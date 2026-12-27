/**
 *  © 2026, slashlib.org.
 */
const expect = require( "expect.js"   );
const path   = require( "node:path" );

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/utils.js'`, () => {
  const utils     = require( "../../lib/utils" );
  const constants = require( "./00.00.constants" );

  before( function ( done ) {
    constants.env.then(() => { done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing exports of module 'lib/utils'", () => {
    it( "Function 'forEachOption' should exist", () => {
        expect( utils.forEachOption ).not.to.be( undefined  );
        expect( utils.forEachOption ).not.to.be( null       );
        expect( utils.forEachOption ).to.be.a(   "function" );
    });
    it( "Function 'getMochaPath' should exist", () => {
        expect( utils.getMochaPath  ).not.to.be( undefined  );
        expect( utils.getMochaPath  ).not.to.be( null       );
        expect( utils.getMochaPath  ).to.be.a(   "function" );
    });
    it( "Function 'getNYCPath' should exist", () => {
        expect( utils.getNYCPath    ).not.to.be( undefined  );
        expect( utils.getNYCPath    ).not.to.be( null       );
        expect( utils.getNYCPath    ).to.be.a(   "function" );
    });
    it( "Function 'isArray' should exist", () => {
        expect( utils.isArray       ).not.to.be( undefined  );
        expect( utils.isArray       ).not.to.be( null       );
        expect( utils.isArray       ).to.be.a(   "function" );
    });
    it( "Function 'isPlainObject' should exist", () => {
        expect( utils.isPlainObject ).not.to.be( undefined  );
        expect( utils.isPlainObject ).not.to.be( null       );
        expect( utils.isPlainObject ).to.be.a(   "function" );
    });
    it( "Function 'resolveFirst' should exist", () => {
        expect( utils.resolveFirst  ).not.to.be( undefined  );
        expect( utils.resolveFirst  ).not.to.be( null       );
        expect( utils.resolveFirst  ).to.be.a(   "function" );
    });
  });
});
