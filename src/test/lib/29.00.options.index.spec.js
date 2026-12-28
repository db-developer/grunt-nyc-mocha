/**
 *  src/test/lib/29.00.options.index.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/options/index.js'.
 *
 *  Covers:
 *  - exports
 *  - function 'toArgs'
 *  - parameters of function 'toArgs'
 *  - returned value of function 'toArgs'
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #59 test: drop the pre-Node-16 error message and comment out console output in the tests
 *  - #80 test: use explicit Promise chains instead of async tests
 *  - #125 test: correct test titles, replace the async hooks and run the README examples
 *  - #126 docs: unify the file headers and remove outdated comments
 *  - #135 test: check the exports of the index modules completely and correct a comment and a title
 *  - #202 test: comparisons do not show the values if they fail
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

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/options/index.js'`, () => {
  const options   = require( "../../lib/options" );
  const constants = require( "./00.00.constants" );

  let env;
  before( function ( done ) {
    constants.env.then(( value ) => { env = value; done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing exports of module 'lib/options'", () => {
    it( "Module should export exactly 'toArgs' (#135)", () => {
        expect( Object.keys( options ).sort()).to.eql([ "toArgs" ]);
    });
    it( "Function 'toArgs' should exist", () => {
        expect( options.toArgs ).not.to.be( undefined  );
        expect( options.toArgs ).not.to.be( null       );
        expect( options.toArgs ).to.be.a(   "function" );
    });
  });
  describe( "Testing function 'toArgs' of module 'lib/options'", () => {
    describe( "Testing parameters of function 'toArgs'", () => {
      it( "should not be callable without parameters", () => {
          const errmsg = "Function 'toArgs': missing parameter 'task'.";
          expect(() => { options.toArgs()}).to.throwException(( error ) => { 
            // console.log( error );
            expect( error ).to.be.an( Error );
            expect( error.message ).to.be( errmsg );
          });
      });

      it( "should not be callable without parameter 'task' {grunt.task}", () => {
          const errmsg = "Function 'toArgs': missing parameter 'task'.";
          expect(() => { options.toArgs( env.grunt )}).to.throwException(( error ) => { 
            // console.log( error );
            expect( error ).to.be.an( Error );
            expect( error.message ).to.be( errmsg );
          });
      });

      it( "should not be callable without parameter 'grunt' {grunt}", () => {
          const errmsg = "Function 'toArgsImpl': missing parameter 'grunt'.";
          expect(() => { options.toArgs( undefined, env.task )}).to.throwException(( error ) => { 
            // console.log( error );
            expect( error ).to.be.an( Error );
            expect( error.message ).to.be( errmsg );
          });
      });
      
      it( "should be callable with parameter 'grunt' {grunt} and 'task' {grunt.task}", () => {
          expect(() => { options.toArgs( env.grunt, env.task ); }).not.to.throwException();
      });
    });
    describe( "Testing returned value of function 'toArgs'", () => {
      it( "should NOT be of type Promise", () => {
          expect(() => {
            const value = options.toArgs( env.grunt, env.task );
            expect( value ).not.to.be.a( Promise );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
      it( "should be an object with 'args' {array} and 'opts' {object}", () => {
          expect(() => {
            const value = options.toArgs( env.grunt, env.task );
            expect( value      ).to.be.an( "object" );
            expect( value.args ).to.be.an( "array"  );
            expect( value.opts ).to.be.an( "object" );
          }).not.to.throwException(/* ( error ) => { console.log( error )} */);
      });
    });
  });
});
