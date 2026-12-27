/**
 *  src/test/lib/90.00.index.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/index.js'.
 *
 *  Covers:
 *  - exports
 *  - function 'registerMultiTask'
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #5 Lint the whole code base with separate ESLint config sections
 *  - #59 test: drop the pre-Node-16 error message and comment out console output in the tests
 *  - #125 test: correct test titles, replace the async hooks and run the README examples
 *  - #126 docs: unify the file headers and remove outdated comments
 *  - #135 test: check the exports of the index modules completely and correct a comment and a title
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

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/index.js'`, () => {
  const index     = require( "../../lib/index" );
  const constants = require( "./00.00.constants" );

  before( function ( done ) {
    constants.env.then(() => { done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing exports of module 'lib'", () => {
    it( "Module should export exactly 'createTaskFunction' and 'registerMultiTask' (#135)", () => {
        expect( Object.keys( index ).sort()).to.eql([ "createTaskFunction", "registerMultiTask" ]);
    });
    it( "Function 'registerMultiTask' should exist", () => {
        expect( index.registerMultiTask ).not.to.be( undefined  );
        expect( index.registerMultiTask ).not.to.be( null       );
        expect( index.registerMultiTask ).to.be.a(   "function" );
    });
  });

  describe( "Testing function 'registerMultiTask' of module 'lib'", () => {
    it( "Testing function 'registerMultiTask'.", () => {
        let   taskname, taskdescription;
        const grunt = {
          registerMultiTask: ( name, description ) => { taskname = name; taskdescription = description; }
        }
        expect(() => { 
          index.registerMultiTask( grunt );
          expect( taskname        ).to.be( "nyc_mocha" );
          expect( taskdescription ).to.be( "Generate coverage reports with nyc from mocha testruns" );
        }).not.to.throwException(/* ( error ) => { console.log( error )} */);
    });
  });
});
