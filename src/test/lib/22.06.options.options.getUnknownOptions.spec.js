/**
 *  src/test/lib/22.06.options.options.getUnknownOptions.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/options/options.js'.
 *
 *  Covers:
 *  - the function 'getUnknownOptions'
 *  - the known options are those of docs/options.md
 *  - the warning of 'getTaskOptions' for unknown options
 *
 *//*
 *  Issues:
 *  - #147 feat: options that the task does not know are ignored without a message
 *  - #149 feat!: remove the deprecated option node.options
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
const fs     = require( "node:fs"   );
const path   = require( "node:path" );

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/options/options.js'`, () => {
  const options   = require( "../../lib/options/options" );
  const constants = require( "./00.00.constants" );

  const DOC       = path.resolve( __dirname, "../../../docs/options.md" );
  const SECTIONS  = [ "mocha", "node", "nyc", "nyc.coverage", "nyc.sourcemap" ];

  // grunt stub: records the lines written to the log
  const gruntstub = () => {
    const lines = [ ];
    return { lines, log: { writeln: ( line ) => { lines.push( line ); }}};
  };
  const taskstub  = ( opts ) => ({ options: () => opts });

  // nest( "nyc.coverage.line", 90 ) returns { nyc: { coverage: { line: 90 }}}
  const nest      = ( name, value ) => name.split( "." ).reduceRight(( inner, key ) => ({ [ key ]: inner }), value );

  // the options in the first column of the tables, e.g. "| `nyc.all` | ..." or "| `node`, `nyc`, `mocha` | ..."
  const documented = () => fs.readFileSync( DOC, "utf8" ).split( /^## /m )
                             .find((    part ) => part.startsWith( "Option values" ))
                             .split( /\r?\n/ )
                             .filter((  line ) => line.startsWith( "| `" ))
                             .flatMap(( line ) => [ ...line.split( "|" )[ 1 ].matchAll( /`([^`]+)`/g )].map(( found ) => found[ 1 ]));

  before( function ( done ) {
    constants.env.then(() => { done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing function 'getUnknownOptions'", () => {
    it( "should exist", () => {
        expect( options.getUnknownOptions ).to.be.a( "function" );
    });
    [ undefined, null, false, { }].forEach(( value ) => {
      it( `should return an empty array for ${ JSON.stringify( value )}`, () => {
          expect( options.getUnknownOptions( value )).to.eql([ ]);
      });
      SECTIONS.forEach(( name ) => {
        it( `should return an empty array if '${ name }' is ${ JSON.stringify( value )}`, () => {
            expect( options.getUnknownOptions( nest( name, value ))).to.eql([ ]);
        });
      });
    });
    [ "include", ...SECTIONS.map(( name ) => `${ name }.unknown` )].forEach(( name ) => {
      [ 1, false, "", [ ], { cwd: "." }].forEach(( value ) => {
        it( `should return '${ name }' with the value ${ JSON.stringify( value )}`, () => {
            expect( options.getUnknownOptions( nest( name, value ))).to.eql([ name ]);
        });
      });
      [ undefined, null ].forEach(( value ) => {
        it( `should not return '${ name }' if it is ${ value }, i.e. not set`, () => {
            expect( options.getUnknownOptions( nest( name, value ))).to.eql([ ]);
        });
      });
    });
    it( "should return all unknown options, those of the task level first", () => {
        const opts = { nyc:   { include: [ "a" ], all: true, coverage: { line: 90, lines: 90 }, sourcemap: { used: true }},
                       mocha: { colour: true },
                       node:  { args: [ ] },
                       files: [ ]};
        expect( options.getUnknownOptions( opts )).to.eql([
          "files", "mocha.colour", "node.args", "nyc.include", "nyc.coverage.line", "nyc.sourcemap.used"
        ]);
    });
    it( "should return a known option in the wrong section", () => {
        expect( options.getUnknownOptions({ lines: 90, nyc: { check: true, cwd: "." }})).to.eql([ "lines", "nyc.check", "nyc.cwd" ]);
    });
    [ "toString", "constructor", "hasOwnProperty" ].forEach(( name ) => {
      it( `should return '${ name }', although every object inherits it`, () => {
          expect( options.getUnknownOptions({ nyc: { [ name ]: 1 }})).to.eql([ `nyc.${ name }` ]);
      });
    });
    it( "should return '__proto__' as an own key", () => {
        expect( options.getUnknownOptions( JSON.parse( '{ "__proto__": 1 }' ))).to.eql([ "__proto__" ]);
    });
    it( "should return the removed option 'node.options' as an unknown option (#149)", () => {
        expect( options.getUnknownOptions({ node: { options: [ "--a" ]}})).to.eql([ "node.options" ]);
    });
    [ true, 1, "text", [ ]].forEach(( value ) => {
      it( `should throw the error for the value of 'nyc' if it is ${ JSON.stringify( value )}`, () => {
          expect(() => { options.getUnknownOptions({ nyc: value }); }).to.throwException(( error ) => {
            expect( error         ).to.be.a( TypeError );
            expect( error.message ).to.contain( "Invalid value for option 'nyc': expected an object or false" );
          });
      });
    });
  });

  describe( "Testing the known options against docs/options.md", () => {
    it( "should find the documented options", () => {
        expect( documented()).to.contain( "cwd" );
        expect( documented()).to.contain( "mocha" );
        expect( documented()).to.contain( "nyc.coverage.lines" );
        expect( documented().length ).to.be.greaterThan( 30 );
    });
    it( "should know every documented option", () => {
        const unknown = documented().filter(( name ) => ! [ "node", "nyc", "mocha", "nyc.coverage" ].includes( name ))
                                    .flatMap(( name ) => options.getUnknownOptions( nest( name, 1 )));
        expect( unknown ).to.eql([ ]);
    });
  });

  describe( "Testing function 'getTaskOptions' with unknown options", () => {
    it( "should log one warning that names all of them", () => {
        const grunt = gruntstub();
        options.getTaskOptions( taskstub({ nyc: { include: [ "a" ], coverage: { line: 90 }}}), grunt );
        expect( grunt.lines ).to.eql([ "Warning: the task ignores options that it does not know: 'nyc.include', 'nyc.coverage.line'. "
                                     + "Check their spelling and their section." ]);
    });
    it( "should return the same options as without them", () => {
        const known = { quiet: true, nyc: { all: true }};
        expect( options.getTaskOptions( taskstub({ ...known, nyc: { all: true, include: [ "a" ]}, silent: true }), gruntstub()))
          .to.eql( options.getTaskOptions( taskstub( known ), gruntstub()));
    });
    it( "should log nothing if all options are known", () => {
        const grunt = gruntstub();
        options.getTaskOptions( taskstub({ cwd: ".", dryrun: false, quiet: true, mocha: { bail: true }, node: { opts: [ ]},
                                           nyc: { all: true, coverage: { lines: 1 }, sourcemap: { use: true }}}), grunt );
        expect( grunt.lines ).to.eql([ ]);
    });
    it( "should name 'node.options' in the warning for unknown options (#149)", () => {
        const grunt = gruntstub();
        options.getTaskOptions( taskstub({ node: { options: [ "--a" ], option: [ "--b" ]}}), grunt );
        expect( grunt.lines ).to.eql([ "Warning: the task ignores options that it does not know: 'node.options', 'node.option'. "
                                     + "Check their spelling and their section." ]);
    });
    it( "should log nothing if the value of a known option is invalid", () => {
        const grunt = gruntstub();
        expect(() => { options.getTaskOptions( taskstub({ unknown: 1, mocha: { color: "false" }}), grunt ); })
          .to.throwException( /Invalid value for option 'mocha.color'/ );
        expect( grunt.lines ).to.eql([ ]);
    });
    [ undefined, null ].forEach(( grunt ) => {
      it( `should not log, but return the options, if parameter 'grunt' is ${ grunt }`, () => {
          expect( options.getTaskOptions( taskstub({ unknown: 1 }), grunt ).quiet ).to.be( false );
      });
    });
  });
});
