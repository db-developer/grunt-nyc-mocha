/**
 *  src/test/lib/02.14.utils.isUnmeasured.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/utils.js'.
 *
 *  Covers:
 *  - exports
 *  - function 'isUnmeasured'
 *
 *//*
 *  Issues:
 *  - #155 feat: a run that measures no file meets every coverage threshold without a message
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

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/utils.js'`, () => {
  const utils = require( "../../lib/utils" );

  // times of the files are set by the test: one before and one after the start
  const START  = Date.UTC( 2026, 0, 1 );
  const before = new Date( START - 60000 );
  const after  = new Date( START + 60000 );
  const base   = path.resolve( __dirname, "../tmp/unmeasured" );

  /**
   *  Creates a folder with raw data of nyc.
   *
   *  @param  {string} name    the name of the folder
   *  @param  {Object} entries file name and `[ content, time ]`
   *  @returns {string} the path of the folder
   */
  function folder( name, entries ) {
    const dir = path.join( base, name );
    fs.mkdirSync( dir, { recursive: true });
    for ( const [ file, [ content, time ]] of Object.entries( entries )) {
      fs.writeFileSync( path.join( dir, file ), content );
      fs.utimesSync(    path.join( dir, file ), time, time );
    }
    return dir;
  }

  describe( "Testing exports of module 'lib/utils'", () => {
    it( "Function 'isUnmeasured' should exist", () => {
        expect( utils.isUnmeasured ).to.be.a( "function" );
    });
  });

  describe( "Testing function 'isUnmeasured' of module 'lib/utils' (#155)", () => {
    it( "should return true if every file is empty and written since the start", () => {
        const dir = folder( "empty", { "a.json": [ "{}", after ], "b.json": [ "{}", after ]});
        expect( utils.isUnmeasured( dir, START )).to.be( true );
    });
    it( "should return true if a file is written at the moment of the start", () => {
        const dir = folder( "moment", { "a.json": [ "{}", new Date( START )]});
        expect( utils.isUnmeasured( dir, START )).to.be( true );
    });
    it( "should ignore subfolders and files that are not '.json'", () => {
        const dir = folder( "others", { "a.json": [ "{}", after ], "notes.txt": [ "some text", after ]});
        fs.mkdirSync( path.join( dir, "processinfo.json" ), { recursive: true });
        expect( utils.isUnmeasured( dir, START )).to.be( true );
    });
    it( "should return false if one file holds coverage data", () => {
        const dir = folder( "measured", { "a.json": [ "{}", after ], "b.json": [ `{"a.js":{}}`, after ]});
        expect( utils.isUnmeasured( dir, START )).to.be( false );
    });
    it( "should return false if an older file holds coverage data, as nyc reports it as well", () => {
        const dir = folder( "kept", { "a.json": [ "{}", after ], "b.json": [ `{"a.js":{}}`, before ]});
        expect( utils.isUnmeasured( dir, START )).to.be( false );
    });
    it( "should return false if every file is older than the start", () => {
        const dir = folder( "old", { "a.json": [ "{}", before ]});
        expect( utils.isUnmeasured( dir, START )).to.be( false );
    });
    it( "should return false for a folder without files", () => {
        expect( utils.isUnmeasured( folder( "nofiles", { }), START )).to.be( false );
    });
    it( "should return false for a folder that does not exist", () => {
        expect( utils.isUnmeasured( path.join( base, "does-not-exist" ), START )).to.be( false );
    });
    for ( const value of [ undefined, null ]) {
      it( `should return false if parameter 'dir' is ${ value }`, () => {
          expect( utils.isUnmeasured( value, START )).to.be( false );
      });
      it( `should return false if parameter 'since' is ${ value }`, () => {
          const dir = folder( "since", { "a.json": [ "{}", after ]});
          expect( utils.isUnmeasured( dir, value )).to.be( false );
      });
    }
  });
});
