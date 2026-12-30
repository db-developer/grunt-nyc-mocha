/**
 *  src/test/lib/22.04.options.options.nodeopts.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/options/options.js'.
 *
 *  Covers:
 *  - the option 'node.opts' and the removed option 'node.options' (#149)
 *
 *//*
 *  Issues:
 *  - #93 fix: the documented option node.opts has no effect, the code reads node.options
 *  - #125 test: correct test titles, replace the async hooks and run the README examples
 *  - #126 docs: unify the file headers and remove outdated comments
 *  - #149 feat!: remove the deprecated option node.options
 *  - #154 docs: the version that removes the option node.options is not named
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

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/options/options.js'`, () => {
  const options     = require( "../../lib/options/options" );
  const index       = require( "../../lib/options"         );
  const constants   = require( "./00.00.constants" );

  const UNKNOWN_MSG = "Warning: the task ignores options that it does not know: 'node.options'. "
                    + "Check their spelling and their section.";

  // grunt stub: records the lines written to the log
  const gruntstub = () => {
    const lines = [ ];
    return { lines, log: { writeln: ( line ) => { lines.push( line ); }}, verbose: { ok: () => { }}};
  };
  const taskstub  = ( node ) => ({ options: () => ({ node }), filesSrc: [ "a.spec.js" ]});

  before( function ( done ) {
    constants.env.then(() => { done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing the option 'node.opts' and the removed option 'node.options' (#149)", () => {
    it( "should pass 'node.opts' to node, before the path of nyc", () => {
        const grunt    = gruntstub();
        const { args } = index.toArgs( grunt, taskstub({ opts: [ "--no-warnings", "--trace-uncaught" ]}));
        expect( args.slice( 0, 2 )).to.eql([ "--no-warnings", "--trace-uncaught" ]);
        expect( grunt.lines       ).to.eql([ ]);
    });
    it( "should ignore 'node.options' as an unknown option and not pass it to node", () => {
        const grunt    = gruntstub();
        const { args } = index.toArgs( grunt, taskstub({ options: [ "--no-warnings" ]}));
        expect( args        ).not.to.contain( "--no-warnings" );
        expect( grunt.lines ).to.eql([ UNKNOWN_MSG ]);
    });
    [ "--no-warnings", 0, true, [ 1 ], { }].forEach(( value ) => {
      it( `should ignore 'node.options' without failing if its value is ${ JSON.stringify( value )}`, () => {
          const grunt  = gruntstub();
          const result = options.getTaskOptions( taskstub({ options: value }), grunt );
          expect( result.node ).to.eql({ exec: false, opts: false });
          expect( grunt.lines ).to.eql([ UNKNOWN_MSG ]);
      });
    });
    [[ "--a" ], [ ]].forEach(( opts ) => {
      it( `should keep 'node.opts' (${ opts.length } entries) and warn about 'node.options' if both are set`, () => {
          const grunt  = gruntstub();
          const result = options.getTaskOptions( taskstub({ opts, options: [ "--b" ]}), grunt );
          expect( result.node.opts ).to.eql( opts );
          expect( grunt.lines      ).to.eql([ UNKNOWN_MSG ]);
      });
    });
    [ undefined, null ].forEach(( value ) => {
      it( `should not log anything if 'node.options' is ${ value }`, () => {
          const grunt  = gruntstub();
          const result = options.getTaskOptions( taskstub({ opts: [ "--a" ], options: value }), grunt );
          expect( result.node.opts ).to.eql([ "--a" ]);
          expect( grunt.lines      ).to.eql([ ]);
      });
      it( `should not use 'node.options' if 'node.opts' is ${ value }`, () => {
          const grunt  = gruntstub();
          const result = options.getTaskOptions( taskstub({ opts: value, options: [ "--b" ]}), grunt );
          expect( result.node.opts ).to.be( false );
          expect( grunt.lines      ).to.eql([ UNKNOWN_MSG ]);
      });
    });
    it( "should warn about 'node.options' if it is false, and not use it", () => {
        const grunt  = gruntstub();
        const result = options.getTaskOptions( taskstub({ opts: [ "--a" ], options: false }), grunt );
        expect( result.node.opts ).to.eql([ "--a" ]);
        expect( grunt.lines      ).to.eql([ UNKNOWN_MSG ]);
    });
    [ undefined, null ].forEach(( grunt ) => {
      it( `should not log and should ignore 'node.options', if parameter 'grunt' is ${ grunt }`, () => {
          const result = options.getTaskOptions( taskstub({ options: [ "--b" ]}), grunt );
          expect( result.node ).to.eql({ exec: false, opts: false });
      });
    });
  });
});
