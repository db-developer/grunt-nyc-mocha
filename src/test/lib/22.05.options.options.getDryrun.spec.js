/**
 *  © 2026, slashlib.org.
 */
const expect = require( "expect.js" );
const path   = require( "node:path" );
const { inspect } = require( "node:util" );

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/options/options.js'`, () => {
  const options   = require( "../../lib/options/options" );
  const constants = require( "./00.00.constants" );

  let saved;
  before( function ( done ) {
    constants.env.then(() => { saved = process.env.DRYRUN; done(); })
                 .catch(( error ) => { done( error ); });
  });

  const setenv = ( value ) => {
    if ( value === undefined ) { delete process.env.DRYRUN; }
    else { process.env.DRYRUN = value; }
  };
  afterEach(() => { setenv( saved ); });

  const UNSET       = [ undefined, null ];
  const ENV_VALID   = [[ undefined, false ], [ "", false ], [ "false", false ], [ "true", true ]];
  const ENV_INVALID = [ "1", "0", "yes", "TRUE", " true", "toString" ];
  const INVALID     = [ "true", "false", "", 0, 1, [ ], { }];

  describe( "Testing exports of module 'lib/options/options'", () => {
    it( "Function 'getDryrun' should exist", () => {
        expect( options.getDryrun ).to.be.a( "function" );
    });
  });

  describe( "Testing function 'getDryrun' of module 'lib/options/options'", () => {
    UNSET.forEach(( value ) => {
      ENV_VALID.forEach(([ env, expected ]) => {
        it( `should return ${ expected } for ${ value } and DRYRUN=${ inspect( env )}`, () => {
            setenv( env );
            expect( options.getDryrun( value )).to.be( expected );
        });
      });
      ENV_INVALID.forEach(( env ) => {
        it( `should throw for ${ value } and DRYRUN=${ inspect( env )}`, () => {
            setenv( env );
            expect(() => { options.getDryrun( value ); }).to.throwException(( error ) => {
              expect( error ).to.be.a( TypeError );
              expect( error.message ).to.be( `Invalid value for environment variable 'DRYRUN': expected "true" or "false", got ${ inspect( env )}` );
            });
        });
      });
    });
    [ true, false ].forEach(( value ) => {
      [ undefined, "", "true", "false", "yes" ].forEach(( env ) => {
        it( `should return ${ value } for ${ value }, also with DRYRUN=${ inspect( env )}`, () => {
            setenv( env );
            expect( options.getDryrun( value )).to.be( value );
        });
      });
    });
    INVALID.forEach(( value ) => {
      [ undefined, "true" ].forEach(( env ) => {
        it( `should throw for ${ inspect( value )} and DRYRUN=${ inspect( env )}`, () => {
            setenv( env );
            expect(() => { options.getDryrun( value ); }).to.throwException(( error ) => {
              expect( error ).to.be.a( TypeError );
              expect( error.message ).to.be( `Invalid value for option 'dryrun': expected true or false, got ${ inspect( value )}` );
            });
        });
      });
    });
  });

  describe( "Testing 'dryrun' of the options returned by 'getTaskOptions'", () => {
    const resolve = ( values ) => options.getTaskOptions({ options: () => values });
    it( "should be true with DRYRUN=true if the option is not set", () => {
        setenv( "true" );
        expect( resolve({ }).dryrun ).to.be( true );
    });
    it( "should be false with DRYRUN=true if the option is false", () => {
        setenv( "true" );
        expect( resolve({ dryrun: false }).dryrun ).to.be( false );
    });
    it( "should throw for an invalid value of DRYRUN", () => {
        setenv( "yes" );
        expect(() => { resolve({ }); }).to.throwException( /environment variable 'DRYRUN'/ );
    });
  });
});
