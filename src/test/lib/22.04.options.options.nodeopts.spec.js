/**
 *  src/test/lib/22.04.options.options.nodeopts.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/options/options.js'.
 *
 *  Covers:
 *  - the options 'node.opts' and 'node.options' (deprecated)
 *
 *//*
 *  Issues:
 *  - #93 fix: the documented option node.opts has no effect, the code reads node.options
 *  - #125 test: correct test titles, replace the async hooks and run the README examples
 *  - #126 docs: unify the file headers and remove outdated comments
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
  const options   = require( "../../lib/options/options" );
  const index     = require( "../../lib/options"         );
  const constants = require( "./00.00.constants" );

  const MESSAGE   = "The option 'node.options' is deprecated and will be removed in version 5.0.0, use 'node.opts' instead.";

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

  describe( "Testing the options 'node.opts' and 'node.options' (deprecated)", () => {
    it( "should pass 'node.opts' to node, before the path of nyc", () => {
        const grunt    = gruntstub();
        const { args } = index.toArgs( grunt, taskstub({ opts: [ "--no-warnings", "--trace-uncaught" ]}));
        expect( args.slice( 0, 2 )).to.eql([ "--no-warnings", "--trace-uncaught" ]);
        expect( grunt.lines       ).to.eql([ ]);
    });
    it( "should pass 'node.options' to node and log that it is deprecated", () => {
        const grunt    = gruntstub();
        const { args } = index.toArgs( grunt, taskstub({ options: [ "--no-warnings" ]}));
        expect( args[ 0 ]   ).to.be( "--no-warnings" );
        expect( grunt.lines ).to.eql([ MESSAGE ]);
    });
    [[ "--a" ], [ ]].forEach(( opts ) => {
      it( `should prefer 'node.opts' (${ opts.length } entries) if both are set`, () => {
          const grunt  = gruntstub();
          const result = options.getTaskOptions( taskstub({ opts, options: [ "--b" ]}), grunt );
          expect( result.node.opts ).to.eql( opts );
          expect( grunt.lines      ).to.eql([ MESSAGE ]);
      });
    });
    [ undefined, null, false ].forEach(( value ) => {
      it( `should not log anything if 'node.options' is ${ value }`, () => {
          const grunt  = gruntstub();
          const result = options.getTaskOptions( taskstub({ opts: [ "--a" ], options: value }), grunt );
          expect( result.node.opts ).to.eql([ "--a" ]);
          expect( grunt.lines      ).to.eql([ ]);
      });
      it( `should use 'node.options' if 'node.opts' is ${ value }`, () => {
          const result = options.getTaskOptions( taskstub({ opts: value, options: [ "--b" ]}), gruntstub());
          expect( result.node.opts ).to.eql([ "--b" ]);
      });
    });
    [ undefined, null ].forEach(( grunt ) => {
      it( `should not log, but use 'node.options', if parameter 'grunt' is ${ grunt }`, () => {
          const result = options.getTaskOptions( taskstub({ options: [ "--b" ]}), grunt );
          expect( result.node ).to.eql({ exec: false, opts: [ "--b" ]});
      });
    });
  });
});
