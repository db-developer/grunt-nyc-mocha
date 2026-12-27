/**
 *  src/test/lib/30.05.tasks.nycmocha.warnUnmeasured.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/tasks/nycmocha.js'.
 *
 *  Covers:
 *  - exports
 *  - function 'warnUnmeasured'
 *
 *//*
 *  Issues:
 *  - #155 feat: a run that measures no file meets every coverage threshold without a message
 *  - #176 docs: that nyc does not measure imported ES modules is not documented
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

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/tasks/nycmocha.js'`, () => {
  const nycmocha = require( "../../lib/tasks/nycmocha" );

  const START = Date.UTC( 2026, 0, 1 );
  const cwd   = path.resolve( __dirname, "../tmp/warnunmeasured" );

  let   lines;
  const grunt = { log: { writeln: ( line ) => { lines.push( line ); }}};

  /**
   *  Creates the options of a run.
   *
   *  @param  {Object} [nyc]    options of nyc; the default checks the coverage
   *  @param  {Object} [others] other options
   *  @returns {Object} the options
   */
  function optionsOf( nyc, others ) {
    return { cwd, dryrun: false, nyc: { coverage: { check: true }, ...nyc }, ...others };
  }

  before(() => {
    const time  = new Date( START + 60000 );
    const write = ( dir, content ) => {
      fs.mkdirSync( path.join( cwd, dir ), { recursive: true });
      fs.writeFileSync( path.join( cwd, dir, "a.json" ), content );
      fs.utimesSync(    path.join( cwd, dir, "a.json" ), time, time );
    };
    write( ".nyc_output", "{}" );
    write( "measured",    `{"a.js":{}}` );
    write( "unmeasured",  "{}" );
  });

  beforeEach(() => { lines = [ ]; });

  describe( "Testing exports of module 'lib/tasks/nycmocha'", () => {
    it( "Function 'warnUnmeasured' should exist", () => {
        expect( nycmocha.warnUnmeasured ).to.be.a( "function" );
    });
  });

  describe( "Testing function 'warnUnmeasured' of module 'lib/tasks/nycmocha' (#155)", () => {
    it( "should log one warning if the coverage is checked and the default folder of nyc holds no data", () => {
        nycmocha.warnUnmeasured( grunt, optionsOf(), START );
        expect( lines ).to.have.length( 1 );
        expect( lines[ 0 ]).to.contain( "Warning: nyc measured no file" );
        expect( lines[ 0 ]).to.contain( "'nyc.includes'" );
    });
    it( "should name ES modules that are loaded with 'import' as a cause (#176)", () => {
        nycmocha.warnUnmeasured( grunt, optionsOf(), START );
        expect( lines[ 0 ]).to.contain( "nyc does not measure ES modules that are loaded with 'import'." );
    });
    it( "should read the folder in 'nyc.temp', relative to 'cwd'", () => {
        nycmocha.warnUnmeasured( grunt, optionsOf({ temp: "unmeasured" }), START );
        expect( lines ).to.have.length( 1 );
        nycmocha.warnUnmeasured( grunt, optionsOf({ temp: "measured" }), START );
        expect( lines ).to.have.length( 1 );
    });
    it( "should log nothing if the coverage is not checked", () => {
        nycmocha.warnUnmeasured( grunt, optionsOf({ coverage: { }}), START );
        nycmocha.warnUnmeasured( grunt, optionsOf({ coverage: { check: false }}), START );
        expect( lines ).to.eql([ ]);
    });
    it( "should log nothing in a dry run", () => {
        nycmocha.warnUnmeasured( grunt, optionsOf({ }, { dryrun: true }), START );
        expect( lines ).to.eql([ ]);
    });
    it( "should log nothing if nyc wrote no data since the start", () => {
        nycmocha.warnUnmeasured( grunt, optionsOf(), START + 120000 );
        expect( lines ).to.eql([ ]);
    });
    for ( const value of [ undefined, null ]) {
      it( `should do nothing if a parameter is ${ value }`, () => {
          expect(() => { nycmocha.warnUnmeasured( value, optionsOf(), START ); }).not.to.throwException();
          expect(() => { nycmocha.warnUnmeasured( grunt, value,       START ); }).not.to.throwException();
          expect(() => { nycmocha.warnUnmeasured( grunt, optionsOf(), value ); }).not.to.throwException();
          expect( lines ).to.eql([ ]);
      });
    }
  });

  describe( "Testing function 'runTask' of module 'lib/tasks/nycmocha' (#155)", () => {
    const { execute, warnUnmeasured } = nycmocha;
    const task = { filesSrc: [ ], options: () => ({ cwd }) };
    let   calls;

    beforeEach(() => {
      calls = [ ];
      nycmocha.warnUnmeasured = ( ...args ) => { calls.push( args ); };
    });
    afterEach(() => { Object.assign( nycmocha, { execute, warnUnmeasured }); });

    it( "should check the measured files after a successful run", ( done ) => {
        nycmocha.execute = () => { expect( calls ).to.eql([ ]); return Promise.resolve( "result" ); };
        expect(() => { nycmocha.runTask( grunt, task )
                               .then(( value ) => {
                                       expect( value ).to.be( "result" );
                                       expect( calls ).to.have.length( 1 );
                                       expect( calls[ 0 ][ 0 ]).to.be( grunt );
                                       expect( calls[ 0 ][ 1 ].cwd ).to.be( cwd );
                                       expect( calls[ 0 ][ 2 ]).to.be.a( "number" );
                                       done();
                                })
                               .catch(( error ) => { done( error ); });
                     }).not.to.throwException();
    });
    it( "should not check them after a failed run", ( done ) => {
        nycmocha.execute = () => Promise.reject( new Error( "failed run" ));
        expect(() => { nycmocha.runTask( grunt, task )
                               .then(() => { done( new Error( "Should be rejected!" )); },
                                     ( error ) => {
                                       expect( error.message ).to.be( "failed run" );
                                       expect( calls ).to.eql([ ]);
                                       done();
                                })
                               .catch(( error ) => { done( error ); });
                     }).not.to.throwException();
    });
  });
});
