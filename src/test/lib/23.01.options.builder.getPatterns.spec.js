/**
 *  src/test/lib/23.01.options.builder.getPatterns.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/options/builder.js'.
 *
 *  Covers:
 *  - function 'getPatterns': the ways to write the files of a Grunt target
 *  - the message of function 'toArgsImpl' for patterns without a file
 *
 *//*
 *  Issues:
 *  - #140 feat: src without a matching file runs the default tests of mocha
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

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/options/builder.js'`, () => {
  const builder = require( "../../lib/options/builder" );
  const options = require( "../../lib/options/options" );

  describe( "Testing exports of module 'lib/options/builder'", () => {
    it( "Function 'getPatterns' should exist", () => {
        expect( builder.getPatterns ).to.be.a( "function" );
    });
  });

  describe( "Testing function 'getPatterns' of module 'lib/options/builder'", () => {
    [ undefined, null, { }, { data: undefined }, { data: null }].forEach(( task ) => {
      it( `should return no patterns if task is ${ JSON.stringify( task )}`, () => {
          expect( builder.getPatterns( task )).to.eql([ ]);
      });
    });

    [
      [ "a target without files",                    { options: { }},                                 [ ]],
      [ "'src' as a string",                         { src: "a/*.js" },                               [ "a/*.js" ]],
      [ "'src' as an array",                         { src: [ "a/*.js", "!a/b.js" ]},                 [ "a/*.js", "!a/b.js" ]],
      [ "'src' as a nested array",                   { src: [[ "a/*.js" ], "b/*.js" ]},               [ "a/*.js", "b/*.js" ]],
      [ "'src' as an empty array",                   { src: [ ]},                                     [ ]],
      [ "'src' that is null",                        { src: null },                                   [ ]],
      [ "'src' that is undefined",                   { src: undefined },                              [ ]],
      [ "'src' with 'expand'",                       { expand: true, cwd: "a", src: "*.js" },         [ "*.js" ]],
      [ "only 'dest'",                               { dest: "a.js" },                                [ ]],
      [ "the target itself as a string",             "a/*.js",                                        [ "a/*.js" ]],
      [ "the target itself as an array",             [ "a/*.js", "b/*.js" ],                          [ "a/*.js", "b/*.js" ]],
      [ "'files' as an object",                      { files: { x: "a/*.js", y: [ "b/*.js" ]}},       [ "a/*.js", "b/*.js" ]],
      [ "'files' as an array with 'src'",            { files: [{ src: "a/*.js" }, { src: [ "b" ]}]},  [ "a/*.js", "b" ]],
      [ "'files' as an array with 'dest: src'",      { files: [{ x: "a/*.js" }]},                     [ "a/*.js" ]],
      [ "'files' as an array with only 'dest'",      { files: [{ dest: "a.js" }]},                    [ ]],
      [ "'files' that is null",                      { files: null },                                 [ ]]
    ].forEach(([ title, data, patterns ]) => {
      it( `should return the patterns of ${ title }`, () => {
          expect( builder.getPatterns({ data })).to.eql( patterns );
      });
    });
  });

  describe( "Testing the message of function 'toArgsImpl' for patterns without a file", () => {
    // returns the lines that are written to the log, and the arguments
    const run = ( task ) => {
      const lines = [ ];
      const grunt = { log: { writeln: ( line ) => { lines.push( line ); }}, verbose: { ok: () => { }}};
      const { args } = builder.toArgsImpl( grunt, task, options.getTaskOptions({ options: () => ({ mocha: { exec: "mocha.js" }})}));
      return { lines, args };
    };

    it( "should name all patterns and announce that the task is going to fail", () => {
        const { lines, args } = run({ data: { src: [ "a/*.js", "b/*.js" ]}, filesSrc: [ ]});
        expect( lines ).to.eql([ "Warning: no file matches 'a/*.js', 'b/*.js' in 'src', so mocha decides which tests run. "
                               + "This is deprecated: from version 4.0.0 on, the task fails." ]);
        expect( args.at( -1 )).to.be( "mocha.js" );
    });

    it( "should log nothing if a file matches", () => {
        expect( run({ data: { src: "a/*.js" }, filesSrc: [ "a/b.js" ]}).lines ).to.eql([ ]);
    });

    [{ options: { }}, { src: [ ]}, undefined, null ].forEach(( data ) => {
      it( `should log nothing without a pattern: ${ JSON.stringify( data )}`, () => {
          expect( run({ data, filesSrc: [ ]}).lines ).to.eql([ ]);
      });
    });
  });
});
