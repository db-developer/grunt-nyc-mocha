/**
 *  src/test/lib/02.11.utils.take.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/utils.js'.
 *
 *  Covers:
 *  - function 'take'
 *
 *//*
 *  Issues:
 *  - #50 Check the option handling against the shared option rules
 *  - #95 docs: the option quiet is not documented
 *  - #111 feat!: invalid option values make the task fail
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

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/utils.js'`, () => {
  const utils     = require( "../../lib/utils" );
  const constants = require( "./00.00.constants" );

  before( function ( done ) {
    constants.env.then(() => { done(); })
                 .catch(( error ) => { done( error ); });
  });
  const SCHEMA = { flag: "boolean", dir: "string", list: "strings", lines: "percent" };

  describe( "Testing function 'take' of module 'lib/utils'", () => {
    it( "should return the defaults with the set values of the source", () => {
        const defaults = { flag: false, dir: false, list: false, lines: false };
        const result   = utils.take({ flag: true, dir: "a", lines: 0 }, "", defaults, SCHEMA );
        expect( result ).to.be(  defaults );
        expect( result ).to.eql({ flag: true, dir: "a", list: false, lines: 0 });
    });
    [ undefined, null ].forEach(( value ) => {
      it( `should keep the defaults for ${ value }`, () => {
          const result = utils.take({ flag: value, dir: value, list: value }, "", { flag: true, dir: "a", list: [ "b" ]}, SCHEMA );
          expect( result ).to.eql({ flag: true, dir: "a", list: [ "b" ]});
      });
    });
    it( "should take false as value of a boolean and as 'not set' for any other kind", () => {
        const result = utils.take({ flag: false, dir: false }, "", { flag: true, dir: "a" }, SCHEMA );
        expect( result ).to.eql({ flag: false, dir: "a" });
    });
    it( "should ignore unknown keys", () => {
        expect( utils.take({ unknown: 1 }, "", { }, SCHEMA )).to.eql({ });
    });
    it( "should copy arrays", () => {
        const source = { list: [ "a" ]};
        const result = utils.take( source, "", { }, SCHEMA );
        expect( result.list ).to.eql(    source.list );
        expect( result.list ).not.to.be( source.list );
    });
    it( "should throw for an invalid value and name the option with its prefix", () => {
        expect(() => { utils.take({ flag: "false" }, "mocha.", { }, SCHEMA ); }).to.throwException(( error ) => {
          expect( error ).to.be.a( TypeError );
          expect( error.message ).to.be( "Invalid value for option 'mocha.flag': expected true or false, got 'false'" );
        });
    });
    [ undefined, null ].forEach(( value ) => {
      it( `should throw a TypeError if 'source' is ${ value }`, () => {
          expect(() => { utils.take( value, "", { }, SCHEMA ); }).to.throwException(( error ) => { expect( error ).to.be.a( TypeError ); });
      });
      it( `should show ${ value } for parameter 'prefix' as text in the error`, () => {
          expect(() => { utils.take({ flag: 1 }, value, { }, SCHEMA ); }).to.throwException( new RegExp( `option '${ value }flag'` ));
      });
      it( `should throw a TypeError if 'defaults' is ${ value } and a value is set`, () => {
          expect(() => { utils.take({ flag: true }, "", value, SCHEMA ); }).to.throwException(( error ) => { expect( error ).to.be.a( TypeError ); });
      });
      it( `should throw a TypeError if 'schema' is ${ value }`, () => {
          expect(() => { utils.take({ }, "", { }, value ); }).to.throwException(( error ) => { expect( error ).to.be.a( TypeError ); });
      });
    });
  });
});
