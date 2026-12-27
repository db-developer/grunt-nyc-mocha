/**
 *  src/test/lib/22.03.options.options.values.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/options/options.js'.
 *
 *  Covers:
 *  - the option values accepted by 'getTaskOptions'
 *
 *//*
 *  Issues:
 *  - #50 Check the option handling against the shared option rules
 *  - #93 fix: the documented option node.opts has no effect, the code reads node.options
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
const { inspect } = require( "node:util" );

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/options/options.js'`, () => {
  const options   = require( "../../lib/options/options" );
  const constants = require( "./00.00.constants" );

  before( function ( done ) {
    constants.env.then(() => { done(); })
                 .catch(( error ) => { done( error ); });
  });
  // the known options and the kind of their values
  const KINDS = {
    "cwd":                      "string",
    "quiet":                    "boolean",
    "mocha.bail":               "boolean",
    "mocha.color":              "boolean",
    "mocha.exec":               "string",
    "mocha.exit":               "boolean",
    "mocha.opts":               "strings",
    "mocha.recursive":          "boolean",
    "mocha.timeout":            "milliseconds",
    "mocha.ui":                 "string",
    "node.exec":                "string",
    "node.opts":                "strings",
    "nyc.all":                  "boolean",
    "nyc.clean":                "boolean",
    "nyc.coverage.branches":    "percent",
    "nyc.coverage.check":       "boolean",
    "nyc.coverage.dir":         "string",
    "nyc.coverage.functions":   "percent",
    "nyc.coverage.lines":       "percent",
    "nyc.coverage.perfile":     "boolean",
    "nyc.coverage.reporter":    "strings",
    "nyc.coverage.statements":  "percent",
    "nyc.excludes":             "strings",
    "nyc.exec":                 "string",
    "nyc.extensions":           "strings",
    "nyc.includes":             "strings",
    "nyc.opts":                 "strings",
    "nyc.requires":             "strings",
    "nyc.sourcemap.create":     "boolean",
    "nyc.sourcemap.use":        "boolean",
    "nyc.temp":                 "string"
  };
  const VALUES = {
    boolean:      { expected: "true or false",
                    valid:    [ true, false ],
                    invalid:  [ "true", "false", "", 0, 1, [ ], { }]},
    string:       { expected: "a non-empty string or false",
                    valid:    [ "text" ],
                    invalid:  [ true, "", 0, 1, [ "text" ], { }]},
    strings:      { expected: "an array of strings or false",
                    valid:    [ [ ], [ "a", "b" ]],
                    invalid:  [ true, "", "text", 0, 1, [ 1 ], [ null ], { }]},
    percent:      { expected: "a number from 0 to 100 or false",
                    valid:    [ 0, 90, 100 ],
                    invalid:  [ true, "", "90", -1, 101, NaN, [ 90 ], { }]},
    milliseconds: { expected: "a number of at least 0 or false",
                    valid:    [ 0, 30000 ],
                    invalid:  [ true, "", "2000", "2s", -1, NaN, Infinity, [ 1 ], { }]}
  };
  const SECTIONS = [ "mocha", "node", "nyc", "nyc.coverage", "nyc.sourcemap" ];

  const nest    = ( name, value  ) => name.split( "." ).reduceRight(( inner, key ) => ({ [ key ]: inner }), value );
  const read    = ( name, object ) => name.split( "." ).reduce(( inner, key ) => inner[ key ], object );
  const resolve = ( values       ) => options.getTaskOptions({ options: () => values });
  const fails   = ( name, expected, value ) => {
    expect(() => { resolve( nest( name, value )); }).to.throwException(( error ) => {
      expect( error ).to.be.a( TypeError );
      expect( error.message ).to.be( `Invalid value for option '${ name }': expected ${ expected }, got ${ inspect( value )}` );
    });
  };

  describe( "Testing the option values accepted by 'getTaskOptions' of module 'lib/options/options'", () => {
    Object.keys( KINDS ).forEach(( name ) => {
      const { expected, valid, invalid } = VALUES[ KINDS[ name ]];

      [ undefined, null ].forEach(( value ) => {
        it( `option '${ name }' should have its default if it is ${ value }`, () => {
            expect( read( name, resolve( nest( name, value )))).to.eql( read( name, resolve({ })));
        });
      });
      valid.forEach(( value ) => {
        it( `option '${ name }' should accept ${ inspect( value )}`, () => {
            expect( read( name, resolve( nest( name, value )))).to.eql( value );
        });
      });
      if ( KINDS[ name ] !== "boolean" ) {
        it( `option '${ name }' should count as not set if it is false`, () => {
            expect( read( name, resolve( nest( name, false )))).to.eql( read( name, resolve({ })));
        });
      }
      invalid.forEach(( value ) => {
        it( `option '${ name }' should make the task fail if it is ${ inspect( value )}`, () => {
            fails( name, expected, value );
        });
      });
    });

    SECTIONS.forEach(( name ) => {
      [ undefined, null, false, { }].forEach(( value ) => {
        it( `section '${ name }' should have its defaults if it is ${ inspect( value )}`, () => {
            expect( resolve( nest( name, value ))).to.eql( resolve({ }));
        });
      });
      [ true, "", "text", 0, 1, [ ]].forEach(( value ) => {
        it( `section '${ name }' should make the task fail if it is ${ inspect( value )}`, () => {
            fails( name, "an object or false", value );
        });
      });
      it( `section '${ name }' should drop unknown keys`, () => {
          expect( resolve( nest( `${ name }.unknown`, 1 ))).to.eql( resolve({ }));
      });
    });

    [ true, "", "--a", 0, 1, [ 1 ], { }].forEach(( value ) => {
      it( `the deprecated option 'node.options' should make the task fail if it is ${ inspect( value )}`, () => {
          fails( "node.options", "an array of strings or false", value );
      });
    });

    it( "should drop unknown options", () => {
        expect( resolve({ unknown: 1 })).to.eql( resolve({ }));
    });
    [ "cwd", "nyc.opts", "unknown" ].forEach(( name ) => {
      it( `should reject a function under the key '${ name }'`, () => {
          expect(() => { resolve( nest( name, () => { })); }).to.throwException(( error ) => {
            expect( error.name ).to.be( "DataCloneError" );
          });
      });
    });
    it( "should not change or share the configuration", () => {
        const values = { nyc: { opts: [ "--a" ], coverage: { lines: 90 }}};
        const result = resolve( values );
        result.nyc.opts.push( "--b" );
        result.nyc.coverage.lines = 1;
        expect( values ).to.eql({ nyc: { opts: [ "--a" ], coverage: { lines: 90 }}});
    });
  });
});
