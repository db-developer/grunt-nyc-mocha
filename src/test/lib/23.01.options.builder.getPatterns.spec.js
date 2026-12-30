/**
 *  src/test/lib/23.01.options.builder.getPatterns.spec.js: grunt-nyc-mocha
 *
 *  Tests of the module 'lib/options/builder.js'.
 *
 *  Covers:
 *  - function 'getPatterns': the ways to write the files of a Grunt target
 *  - function 'getUnmatchedPatterns': the patterns that match no file
 *  - the messages of function 'toArgsImpl' for patterns without a file
 *
 *//*
 *  Issues:
 *  - #140 feat: src without a matching file runs the default tests of mocha
 *  - #148 feat!: make the task fail if the patterns in src match no file
 *  - #153 feat: a single pattern in src that matches no file goes unnoticed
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
const grunt  = require( "grunt" );
const path   = require( "node:path" );

describe( `${ path.relative( process.cwd(), __filename )} - Testing module 'lib/options/builder.js'`, () => {
  const builder = require( "../../lib/options/builder" );
  const options = require( "../../lib/options/options" );

  describe( "Testing exports of module 'lib/options/builder'", () => {
    it( "Function 'getPatterns' should exist", () => {
        expect( builder.getPatterns ).to.be.a( "function" );
    });
    it( "Function 'getUnmatchedPatterns' should exist", () => {
        expect( builder.getUnmatchedPatterns ).to.be.a( "function" );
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

  describe( "Testing function 'getUnmatchedPatterns' of module 'lib/options/builder'", () => {
    const found = "src/lib/options/builder.js";
    const isdir = ( file ) => grunt.file.isDir( file );

    [ undefined, null ].forEach(( value ) => {
      it( `should throw if grunt is ${ value }`, () => {
          expect(() => { builder.getUnmatchedPatterns( value, { data: { src: found }}); })
            .to.throwException( /missing parameter 'grunt'/ );
      });
      it( `should return no patterns if task is ${ value }`, () => {
          expect( builder.getUnmatchedPatterns( grunt, value )).to.eql([ ]);
      });
    });

    [
      [ "a target without files",                    { options: { }},                                                 [ ]],
      [ "patterns that all match",                   { src: [ found, "src/lib/options/*.js" ]},                       [ ]],
      [ "one pattern without a file",                { src: [ found, "nomatch/*.js" ]},                               [ "nomatch/*.js" ]],
      [ "a pattern without a file in first place",   { src: [ "nomatch/*.js", found ]},                               [ "nomatch/*.js" ]],
      [ "several patterns without a file",           { src: [ "x/*.js", found, "y/*.js" ]},                           [ "x/*.js", "y/*.js" ]],
      [ "the same pattern twice",                    { src: [ "x/*.js", found, "x/*.js" ]},                           [ "x/*.js" ]],
      [ "a missing file without a wildcard",         { src: [ found, "nomatch.js" ]},                                 [ "nomatch.js" ]],
      [ "a directory",                               { src: [ found, "src/lib" ]},                                    [ ]],
      [ "a negated pattern without a file",          { src: [ found, "!nomatch/*.js" ]},                              [ ]],
      [ "a pattern whose files are excluded",        { src: [ found, "src/lib/utils.js", "!src/lib/utils.js" ]},      [ ]],
      [ "'expand' with 'cwd'",                       { expand: true, cwd: "src/lib/options", src: [ "builder.js", "utils.js" ]}, [ "utils.js" ]],
      [ "'filter' as a string",                      { filter: "isFile", src: [ found, "src/lib" ]},                  [ "src/lib" ]],
      [ "'filter' as a function",                    { filter: isdir,    src: [ found, "src/lib" ]},                  [ found ]],
      [ "the target itself as an array",             [ found, "nomatch/*.js" ],                                       [ "nomatch/*.js" ]],
      [ "'files' as an object",                      { files: { x: found, y: [ "nomatch/*.js" ]}},                    [ "nomatch/*.js" ]],
      [ "'files' with a 'cwd' of each entry",        { files: [{ expand: true, cwd: "src/lib/options", src: "builder.js" },
                                                               { expand: true, cwd: "src/lib",         src: "builder.js" }]}, [ "builder.js" ]]
    ].forEach(([ title, data, patterns ]) => {
      it( `should return the patterns without a file of ${ title }`, () => {
          expect( builder.getUnmatchedPatterns( grunt, { data })).to.eql( patterns );
      });
    });
  });

  describe( "Testing the messages of function 'toArgsImpl' for patterns without a file", () => {
    // returns the lines that are written to the log, and the arguments
    const run = ( task ) => {
      const lines = [ ];
      const stub  = { file: grunt.file, log: { writeln: ( line ) => { lines.push( line ); }}, verbose: { ok: () => { }}};
      const { args } = builder.toArgsImpl( stub, task, options.getTaskOptions({ options: () => ({ mocha: { exec: "mocha.js" }})}));
      return { lines, args };
    };

    [
      [ "one pattern",              { src: "a/*.js" },                "'a/*.js'"            ],
      [ "several patterns",         { src: [ "a/*.js", "b/*.js" ]},   "'a/*.js', 'b/*.js'"  ],
      [ "only a negated pattern",   { src: "!a/*.js" },               "'!a/*.js'"           ],
      [ "'files' as an object",     { files: { x: [ "a/*.js" ]}},     "'a/*.js'"            ]
    ].forEach(([ title, data, names ]) => {
      it( `should throw and name every pattern if none matches a file: ${ title } (#148)`, () => {
          expect(() => { run({ data, filesSrc: [ ]}); }).to.throwException(( error ) => {
            expect( error ).to.be.an( Error );
            expect( error.message ).to.be( `no file matches ${ names } in 'src'.` );
          });
      });
    });

    it( "should log nothing if a file matches", () => {
        expect( run({ data: { src: "a/*.js" }, filesSrc: [ "a/b.js" ]}).lines ).to.eql([ ]);
    });

    it( "should name only the patterns without a file if others match, and pass on the files (#153)", () => {
        const file = "src/lib/options/builder.js";
        const { lines, args } = run({ data: { src: [ "a/*.js", file, "b/*.js", "!c/*.js" ]}, filesSrc: [ file ]});
        expect( lines ).to.eql([ "Warning: no file matches 'a/*.js', 'b/*.js' in 'src'. The tests of the other patterns run." ]);
        expect( args.at( -1 )).to.be( file );
    });

    it( "should log nothing if every one of several patterns matches (#153)", () => {
        const src = [ "src/lib/options/builder.js", "src/lib/*.js" ];
        expect( run({ data: { src }, filesSrc: grunt.file.expand( src )}).lines ).to.eql([ ]);
    });

    [{ options: { }}, { src: [ ]}, undefined, null ].forEach(( data ) => {
      it( `should log nothing and pass on no file without a pattern: ${ JSON.stringify( data )}`, () => {
          const { lines, args } = run({ data, filesSrc: [ ]});
          expect( lines ).to.eql([ ]);
          expect( args.at( -1 )).to.be( "mocha.js" );
      });
    });
  });
});
