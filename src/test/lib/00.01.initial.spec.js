/**
 *  © 2026, slashlib.org.
 *
 *  Initial tests - to be run in advance to any other test.
 *
 */ // use nodes default assertions
const assert = require( "assert"    );
const path   = require( "node:path" );

describe( `${ path.relative( process.cwd(), __filename )}`, () => {
  const constants = require( "./00.00.constants" );

  before( function ( done ) {
    constants.env.then(() => { done(); })
                 .catch(( error ) => { done( error ); });
  });

  describe( "Testing for prerequisites.", () => {
    it( "Check for availability of assertion library 'expect.js'", () => {
        assert.doesNotThrow(() => {
            require( "expect.js" );
        }, undefined, "Missing assertion framework 'expect.js'" );
    });
  });
  describe( "Testing the content of build/ (#76).", () => {
    const grunt    = require( "grunt" );
    const pkg      = require( "../../../package.json" );
    const copy     = require( "../../../.config/grunt/copy.js" );
    const jsonfile = require( "../../../.config/grunt/jsonfile.js" );
    const config   = copy( grunt, { BUILDDIR: "build", DOCSDIR: "docs", SCRITPSDIR: "src/scripts",
                                    TASKSDIR: "src/tasks" });
    const merge    = jsonfile( grunt, { BUILDDIR: "build" }).build.merge;
    const excluded = [ "AGENTS.md", "CODE_OF_CONDUCT.md" ];
    const internal = ( entry ) => entry === "AGENTS.md" || entry === "docs" || entry.startsWith( "docs/" );
    const always   = [ "package.json", "README.md", "LICENSE" ];

    /**
     *  Returns the paths, relative to build/, that copy:build writes.
     *
     *  @returns {Array<string>} the destination paths
     */
    function copiedPaths( ) {
      const paths = [ ];
      for ( const entry of config.build.files ) {
            const cwd   = entry.expand ? ( entry.cwd || "." ) : ".";
            const files = grunt.file.expand({ cwd, filter: entry.filter || "isFile" }, entry.src );
            for ( const file of files ) {
                  const name = entry.expand && entry.flatten ? path.basename( file ) : file;
                  paths.push( path.posix.relative( "build", path.posix.join( entry.dest, name )));
            }
      }
      return paths;
    }

    it( "'files' in package.json lists AI.md, CHANGELOG.md, scripts, tasks and lib (#76)", () => {
        assert.deepStrictEqual([ ...pkg.files ].sort(), [ "AI.md", "CHANGELOG.md", "lib", "scripts", "tasks" ]);
    });
    it( "copy:build copies the files of the package that are not generated (#76)", () => {
        assert.deepStrictEqual( copiedPaths( ).sort(), [ "AI.md", "CHANGELOG.md", "LICENSE", "README.md",
                                                         "scripts/sourcemapsupport.js", "tasks/tasks.js" ]);
    });
    it( "copy:build copies neither AGENTS.md nor CODE_OF_CONDUCT.md (#76)", () => {
        const copied = copiedPaths( ).filter(( file ) => excluded.includes( file ));
        assert.deepStrictEqual( copied, [ ], `Copied into build/: ${ copied.join( ", " )}` );
    });
    it( "copy:build copies only what 'files' in package.json lists (#76)", () => {
        const unlisted = copiedPaths( ).filter(( file ) => {
              const top = file.split( "/" )[ 0 ];
              return !always.includes( top ) && !pkg.files.includes( top ) && !pkg.files.includes( file );
        });
        assert.deepStrictEqual( unlisted, [ ], `Copied into build/ but not listed in 'files': ${ unlisted.join( ", " )}` );
    });
    it( "copy:build copies no contributor material (AGENTS.md, docs/) (#76)", () => {
        const copied = copiedPaths( ).filter( internal );
        assert.deepStrictEqual( copied, [ ], `Copied into build/: ${ copied.join( ", " )}` );
    });
    it( "'main' of package.json and of build/package.json is a file that copy:build writes (#76)", () => {
        assert.strictEqual( pkg.main,   "tasks/tasks.js" );
        assert.strictEqual( merge.main, "tasks/tasks.js" );
        assert.ok( copiedPaths( ).includes( merge.main ));
    });
  });
});
