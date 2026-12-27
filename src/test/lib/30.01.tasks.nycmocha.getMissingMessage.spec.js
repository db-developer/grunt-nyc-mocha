/**
 *  src/test/lib/30.01.tasks.nycmocha.getMissingMessage.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/tasks/nycmocha.js'.
 *
 *  Covers:
 *  - exports
 *  - function 'getMissingMessage'
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #5 Lint the whole code base with separate ESLint config sections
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

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/tasks/nycmocha.js'`, () => {
  const nycmocha  = require( "../../lib/tasks/nycmocha" );
  const constants = require( "./00.00.constants" );

  before( function ( done ) {
    constants.env.then(() => { done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing exports of module 'lib/tasks/nycmocha'", () => {
    it( "Function 'getMissingMessage' should exist", () => {
        expect( nycmocha.getMissingMessage ).not.to.be( undefined  );
        expect( nycmocha.getMissingMessage ).not.to.be( null       );
        expect( nycmocha.getMissingMessage ).to.be.a(   "function" );
    });
  });

  describe( "Testing function 'getMissingMessage' of module 'lib/tasks/nycmocha'", () => {

    it( "should return normalized message for property 'obj.args'", () => {
        const result = nycmocha.getMissingMessage( "obj.args" );
        expect( result ).to.be( "execute: Missing property 'obj.args'." );
    });

    it( "should return normalized message for property 'obj.opts'", () => {
        const result = nycmocha.getMissingMessage( "obj.opts" );
        expect( result ).to.be( "execute: Missing property 'obj.opts'." );
    });

    it( "should return normalized message for nested property names", () => {
        const result = nycmocha.getMissingMessage( "options.node.exec" );
        expect( result ).to.be( "execute: Missing property 'options.node.exec'." );
    });

    it( "should handle empty string as property name", () => {
        const result = nycmocha.getMissingMessage( "" );
        expect( result ).to.be( "execute: Missing property ''." );
    });

    it( "should stringify non-string values (number)", () => {
        const result = nycmocha.getMissingMessage( 123 );
        expect( result ).to.be( "execute: Missing property '123'." );
    });

    it( "should stringify undefined property name", () => {
        const result = nycmocha.getMissingMessage( undefined );
        expect( result ).to.be( "execute: Missing property 'undefined'." );
    });

    it( "should stringify null property name", () => {
        const result = nycmocha.getMissingMessage( null );
        expect( result ).to.be( "execute: Missing property 'null'." );
    });
  });
});