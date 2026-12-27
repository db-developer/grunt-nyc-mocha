/**
 *  src/test/lib/02.02.utils.getMochaPath.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/utils.js'.
 *
 *  Covers:
 *  - exports
 *  - function 'getMochaPath'
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #3 Mocha 12 is not found: bin/_mocha no longer exists
 *  - #5 Lint the whole code base with separate ESLint config sections
 *  - #124 test: check the coverage per file and test the messages for a missing mocha or nyc
 *  - #125 test: correct test titles, replace the async hooks and run the README examples
 *  - #126 docs: unify the file headers and remove outdated comments
 *  - #168 fix: options of Node.js in mocha.opts have no effect with mocha 11 and earlier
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

  describe( "Testing exports of module 'lib/utils'", () => {
    it( "Function 'getMochaPath' should exist", () => {
        expect( utils.getMochaPath    ).not.to.be( undefined  );
        expect( utils.getMochaPath    ).not.to.be( null       );
        expect( utils.getMochaPath    ).to.be.a(   "function" );
    });
  });
  describe( "Testing function 'getMochaPath' of module 'lib/utils'", () => {
    it( "should be callable without parameters", () => {
        expect(() => { utils.getMochaPath(); }).not.to.throwException();
    });

    it( "should return a path {string}", () => {
        const value = utils.getMochaPath();
        expect( value ).to.be.a( "string" );
    });

    // regression test for issue #3: mocha 12 has no 'bin/_mocha'
    it( "should return the start script of the installed mocha version", () => {
        const fs    = require( "node:fs" );
        const value = utils.getMochaPath();
        expect( fs.existsSync( value )).to.be( true );
        expect([ "mocha.js", "mocha" ]).to.contain( path.basename( value ));
        expect( path.basename( path.dirname( value ))).to.be( "bin" );
    });
    // 'bin/_mocha' ignores options of Node.js
    [{ versions: "7 to 9",   scripts: [ "mocha/bin/_mocha", "mocha/bin/mocha"    ], expected: "mocha/bin/mocha"    },
     { versions: "10 and 11", scripts: [ "mocha/bin/_mocha", "mocha/bin/mocha.js" ], expected: "mocha/bin/mocha.js" },
     { versions: "12",       scripts: [ "mocha/bin/mocha.js" ],                     expected: "mocha/bin/mocha.js" }
    ].forEach(({ versions, scripts, expected }) => {
      it( `should return '${ expected }' for mocha ${ versions } (#168)`, () => {
          const resolve = ( specifier ) => {
            if ( scripts.includes( specifier )) { return specifier; }
            throw new Error( `Cannot find module '${ specifier }'` );
          };
          expect( utils.getMochaPath( resolve )).to.be( expected );
      });
    });
    it( "should use 'require.resolve' if 'resolve' is null (#124)", () => {
        expect( utils.getMochaPath( null )).to.be( utils.getMochaPath());
    });
    it( "should throw an error that names the missing peer dependency (#124)", () => {
        const cause   = new Error( "Cannot find module" );
        const resolve = () => { throw cause; };
        expect(() => { utils.getMochaPath( resolve ); }).to.throwException(( error ) => {
          expect( error         ).to.be.an( Error );
          expect( error.message ).to.be( "Mocha peer dependency missing.  Please \"npm install mocha\"" );
          expect( error.cause   ).to.be( cause );
        });
    });
  });
});
