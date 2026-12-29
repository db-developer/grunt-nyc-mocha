/**
 *  src/test/lib/00.04.readme.spec.js: grunt-nyc-mocha
 *
 *  Checks that every code block of README.md is run by a test. The tests of the
 *  packed plugin (90.01.package.spec.js) read the examples from the README and
 *  run them, so there are no copies to compare.
 *
 *  Covers:
 *  - every code block of the README is one of these examples or an exception
 *    with a reason
 *  - the other direction: an unknown block, a missing example and an outdated
 *    exception are reported
 *
 *//*
 *  Issues:
 *  - #214 test: check that every code example of the README is run by a test
 *  - #216 test: check the commands in code elements of the README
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

const fs         = require( "node:fs"   );
const path       = require( "node:path" );
const expect     = require( "expect.js" );
const { README_RUNS, exampleOf, getBlocks, isExample } = require( "./00.03.readme.examples" );

const README     = fs.readFileSync( path.resolve( __dirname, "../../../README.md" ), "utf8" );

/** The start of the first line of every example that the tests of the packed plugin run. */
const EXAMPLES   = README_RUNS.flatMap(( run ) => Object.values( run.examples ));

/**
 *  The blocks that no test runs, as { language, code, reason }; each entry has
 *  to match exactly one block.
 */
const EXCEPTIONS = [
  { language: "<code>", code: "npm install grunt-nyc-mocha --save-dev",         reason: "installation" },
  { language: "<code>", code: "npm install load-grunt-config-files --save-dev", reason: "installation" },
  { language: "<code>", code: "npm install load-grunt-plugin-tasks --save-dev", reason: "installation" }
];

/** Tells whether an exception stands for a block. */
function isException( exception, block ) {
  return exception.language === block.language && exception.code === block.code.trim();
}

/** Returns a message for every unknown block, and for every example and exception that does not match exactly one block. */
function findProblems( markdown, examples, exceptions ) {
  const blocks = getBlocks( markdown );
  return [
    ...blocks.filter(( block ) => ! examples.some((   example   ) => isExample( block, example )))
             .filter(( block ) => ! exceptions.some(( exception ) => isException( exception, block )))
             .map((    block ) => `README.md:${ block.line } (${ block.language }) is not run by a test` ),
    ...examples.filter(( example ) => blocks.filter(( block ) => isExample( block, example )).length !== 1 )
               .map((    example ) => `the example '${ example }' does not match exactly one block` ),
    ...exceptions.filter(( exception ) => blocks.filter(( block ) => isException( exception, block )).length !== 1 )
                 .map((    exception ) => `the exception '${ exception.code }' does not match exactly one block` )
  ];
}

describe( "00.04.readme.spec.js", () => {
  describe( "Testing the code blocks of the README (#214)", () => {
    it( "should find blocks, and every line with a fence belongs to a block", () => {
        expect( getBlocks( README )).not.to.be.empty();
        expect( README.match( /^.*(```|~~~).*$/gm )).to.have.length( 2 * getBlocks( README ).filter(({ language }) => language !== "<code>" ).length );
    });
    it( "should find every block among the examples that are run, or among the exceptions", () => {
        expect( findProblems( README, EXAMPLES, EXCEPTIONS )).to.eql([ ]);
    });
  });

  describe( "Testing that a missing example is reported (#214)", () => {
    EXAMPLES.forEach(( example ) => {
      const message = `the example '${ example }' does not match exactly one block`;

      it( `should report '${ example }', if its first line is changed in the README`, () => {
          const { line } = getBlocks( README ).find(( block ) => isExample( block, example ));
          const changed  = README.replace( example, () => "// changed" );
          expect( findProblems( changed, EXAMPLES, EXCEPTIONS ))
            .to.eql([ `README.md:${ line } (javascript) is not run by a test`, message ]);
      });
      it( `should report '${ example }', if the README contains it twice`, () => {
          const twice = `${ README }\n\`\`\`javascript\n${ example }\n\`\`\`\n`;
          expect( findProblems( twice, EXAMPLES, EXCEPTIONS )).to.eql([ message ]);
      });
      it( `should report the block of '${ example }', if no test runs it`, () => {
          const { line } = getBlocks( README ).find(( block ) => isExample( block, example ));
          const others   = EXAMPLES.filter(( other ) => other !== example );
          expect( findProblems( README, others, EXCEPTIONS ))
            .to.eql([ `README.md:${ line } (javascript) is not run by a test` ]);
      });
    });
    it( "should report every example, if the README is empty", () => {
        expect( findProblems( "", EXAMPLES, [ ])).to.have.length( EXAMPLES.length );
    });
  });

  describe( "Testing unknown blocks and exceptions (#214)", () => {
    const exception = { language: "bash", code: "run", reason: "test" };
    const block     = "``` bash\nrun\n```\n";
    const outdated  = "the exception 'run' does not match exactly one block";

    [
      [ "without a language",                   "text\n\n```\nunknown\n```\n",                    "README.md:3 ()"           ],
      [ "with a space before the language",     "``` javascript\nunknown\n```\n",                 "README.md:1 (javascript)" ],
      [ "in a list, with CRLF as line endings", "- item\r\n\r\n  ```js\r\n  unknown\r\n  ```\r\n", "README.md:3 (js)"         ],
      [ "with tildes as fence",                 "~~~js\nunknown\n~~~\n",                          "README.md:1 (js)"         ],
      [ "as a line with a code element",        "text\r\n\r\n<code>unknown</code>  \r\n",         "README.md:3 (<code>)"     ]
    ].forEach(([ title, markdown, place ]) => {
      it( `should report an unknown block ${ title }`, () => {
          expect( findProblems( markdown, [ ], [ ])).to.eql([ `${ place } is not run by a test` ]);
      });
    });
    it( "should ignore code elements within a text, and those in a code block (#216)", () => {
        expect( getBlocks( "a <code>b</code>\n<code>c</code>, <code>d</code>\n" )).to.eql([ ]);
        expect( getBlocks( "```html\n<code>e</code>\n```\n" )).to.eql([{ language: "html", code: "<code>e</code>\n", line: 1 }]);
    });
    it( "should accept an exception that matches exactly one block", () => {
        expect( findProblems( block, [ ], [ exception ])).to.eql([ ]);
    });
    it( "should report an exception without a block, or with several blocks", () => {
        expect( findProblems( "",                    [ ], [ exception ])).to.eql([ outdated ]);
        expect( findProblems( `${ block }${ block }`, [ ], [ exception ])).to.eql([ outdated ]);
    });
    it( "should report a command that is changed, and its exception", () => {
        expect( findProblems( block.replace( "run", "run --all" ), [ ], [ exception ]))
          .to.eql([ "README.md:1 (bash) is not run by a test", outdated ]);
    });
  });

  describe( "Testing the function that reads an example for its run (#214)", () => {
    const markdown = "```javascript\r\n// one\r\na();\r\n```\r\n\r\n```javascript\r\n// two\r\n```\r\n";

    it( "should return the code of the example, with LF as line endings", () => {
        expect( exampleOf( markdown, "// one" )).to.be( "// one\na();\n" );
    });
    it( "should fail, if no example or several examples start with the comment", () => {
        expect(() => exampleOf( markdown, "// three" )).to.throwException( /'\/\/ three', found 0/ );
        expect(() => exampleOf( markdown, "// "      )).to.throwException( /'\/\/ ', found 2/ );
    });
  });
});
