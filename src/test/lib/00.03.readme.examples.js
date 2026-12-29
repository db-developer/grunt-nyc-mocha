/**
 *  src/test/lib/00.03.readme.examples.js: grunt-nyc-mocha
 *
 *  Shared helper of the tests: the examples of README.md that the tests of the
 *  packed plugin run, and the functions that find code blocks in Markdown.
 *
 *//*
 *  Issues:
 *  - #125 test: correct test titles, replace the async hooks and run the README examples
 *  - #214 test: check that every code example of the README is run by a test
 *  - #218 chore: load the Grunt configuration with load-grunt-config-files
 *  - #220 chore: load the Grunt plugins with load-grunt-plugin-tasks
 *
 *  © 2026, db-developer.
 *  Licensed under the MIT license.
 *
 *  Contributors: db-developer
 *
 *  Distributed  WITHOUT  ANY WARRANTY;  without  even the  implied
 *  warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.
 */
"use strict";

/**
 *  The runs of Grunt with the examples of README.md. 90.01.package.spec.js
 *  executes every run, 00.04.readme.spec.js checks that no example of the
 *  README is left out. 'examples' maps each file that is written for the run to
 *  the start of the first line of its example; 'report' is the directory of the
 *  coverage report that the run has to write.
 *
 *  @type {Array<{title: string, gruntfile: string, examples: Object<string, string>, report: (string|undefined)}>}
 */
const README_RUNS = [
  {
    title:     "README example of the raw usage should run the test as printed (#125)",
    gruntfile: "Gruntfile.raw.js",
    examples:  { "Gruntfile.raw.js": "// extract from Gruntfile.js" }
  },{
    // load-grunt-config-files and load-grunt-plugin-tasks are not installed in
    // the empty project; Node.js finds those of this repository above it
    title:     "README example with 'load-grunt-config-files' should run the test and write the report to 'dist/coverage/' (#125)",
    gruntfile: "Gruntfile.config.js",
    examples:  { "Gruntfile.config.js":        "// extract from (a much cleaner) Gruntfile.js",
                 ".config/grunt/nyc_mocha.js": "// extract from nyc_mocha.js" },
    report:    "dist/coverage"
  }
];

/**
 *  Returns the fenced code blocks of a Markdown text, and the lines that consist
 *  of one <code> element (language "<code>"), with LF as line endings.
 *
 *  @param  {string} markdown the content of a Markdown file
 *  @returns {Array<{language: string, code: string, line: number}>} the blocks,
 *           each with the line where it starts
 */
function getBlocks( markdown ) {
  const text = markdown.replaceAll( "\r\n", "\n" );
  return [ ...text.matchAll( /^[ \t]*(`{3,}|~{3,})[ \t]*([^\s`]*)[^\n`]*\n([\s\S]*?)^[ \t]*\1[`~]*[ \t]*$|^[ \t]*<code>((?:(?!<\/?code>).)*)<\/code>[ \t]*$/gm )]
         .map(( match ) => ({ language: match[ 2 ] ?? "<code>", code: match[ 3 ] ?? match[ 4 ],
                              line:     text.slice( 0, match.index ).split( "\n" ).length }));
}

/**
 *  Tells whether a code block is the JavaScript example whose first line starts
 *  with a comment.
 *
 *  @param  {{language: string, code: string}} block   the code block
 *  @param  {string}                           comment the start of the first line of the example
 *  @returns {boolean} true for the example
 */
function isExample( block, comment ) {
  return block.language === "javascript" && block.code.startsWith( comment );
}

/**
 *  Returns the JavaScript example of a Markdown text whose first line starts
 *  with a comment.
 *
 *  @param  {string} markdown the content of the README or another Markdown file
 *  @param  {string} comment  the start of the first line of the example
 *  @returns {string} the code of the example
 *  @throws {Error} if not exactly one example starts with the comment
 */
function exampleOf( markdown, comment ) {
  const found = getBlocks( markdown ).filter(( block ) => isExample( block, comment ));
  if ( found.length !== 1 ) {
       throw new Error( `expected one example that starts with '${ comment }', found ${ found.length }` );
  }
  return found[ 0 ].code;
}

module.exports = { README_RUNS, exampleOf, getBlocks, isExample };
