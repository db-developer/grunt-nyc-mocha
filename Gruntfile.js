/**
 *  © 2019 - 2026, db-developer.
 *  Licensed under the MIT license.
 */
"use strict";

const path          = require( "path"            );
const strings       = require( "./.config/strings" );

// The directories are joined with "/" (path.posix.join), not with the
// separator of the platform: the task configuration uses them as file system
// paths and in glob patterns, which know only "/".
const env = {
  APIDIR:       path.posix.join( `${ strings.DOCS }`, `${ strings.API }.md`  ),
  BUILDDIR:     `${ strings.BUILD }`,
  CONFDIR:      `${ strings.DOT   }${ strings.CONFIG }`,
  COVERAGEDIR:  path.posix.join( `${ strings.DIST  }`, `${ strings.COVERAGE }` ),
  DOCSDIR:      `${ strings.DOCS  }`,
  DISTDIR:      `${ strings.DIST  }`,
  LIBDIR:       path.posix.join( `${ strings.SRC   }`, `${ strings.LIB }`     ),
  PACKAGEDIR:   path.posix.join( `${ strings.SRC   }`, `${ strings.TEST  }`, `${ strings.TMP }`, `${ strings.PACKAGE }` ),
  PKGTESTDIR:   path.posix.join( `${ strings.SRC   }`, `${ strings.TEST  }`, `${ strings.PACKAGE }` ),
  SCRITPSDIR:   path.posix.join( `${ strings.SRC   }`, `${ strings.SCRIPTS }` ),
  SRCDIR:       `${ strings.SRC   }`,
  STRINGS:      strings,
  TASKSDIR:     path.posix.join( `${ strings.SRC   }`, `${ strings.TASKS }`   ),
  TEMPLATEDIR:  path.posix.join( `${ strings.SRC   }`, `${ strings.TEST  }`, `${ strings.TEMPLATES }` ),
  TESTDIR:      path.posix.join( `${ strings.SRC   }`, `${ strings.TEST  }`, `${ strings.LIB }` ),
  TMPDIR:       path.posix.join( `${ strings.SRC   }`, `${ strings.TEST  }`, `${ strings.TMP }` )
};

const GRUNTCONFDIR = path.join( process.cwd(), env.CONFDIR, strings.GRUNT );

module.exports = function( grunt ) {

  require( "load-grunt-config-files" )( grunt, { configPath: GRUNTCONFDIR, data: env });
  require( "load-grunt-tasks"        )( grunt );

  // run all: tests, API documentation, build and the test of the packed plugin
  grunt.registerTask( strings.ALL,      [ strings.TEST, strings.DOCS, strings.BUILD,
                                          strings.TESTPACKAGE ]);

  // run lint and all tests by default before packaging
  grunt.registerTask( strings.BUILD,    [ strings.ESLINT,   `${ strings.CLEAN }:build`,
                                          strings.MKDIR,    `${ strings.COPY  }:build`,
                                          strings.JSONFILE, strings.BUILDRO ]);

  // run rollup: bundle the entry module into build/
  grunt.registerTask( strings.BUILDRO,  [ strings.CALL_ROLLUP ]);

  // run default
  grunt.registerTask( strings.DEFAULT,  [ strings.ALL ]);

  // run dist: clean dist and pack build into dist
  grunt.registerTask( strings.DIST,     [ `${ strings.CLEAN }:dist`,  `${ strings.CALL_NPM }:pack` ]);

  // run docs
  grunt.registerTask( strings.DOCS,     [ strings.ESLINT, `${ strings.CLEAN }:docs`, strings.JSDOC2MD ]);

  // run test: the one test run, with check_outdated, lint and coverage
  // clean: named targets only; clean:docs belongs to the docs task
  grunt.registerTask( strings.TEST,     [ strings.CHKOUTDATED,        strings.ESLINT,
                                          `${ strings.CLEAN }:build`, `${ strings.CLEAN }:coverage`,
                                          `${ strings.CLEAN }:dist`,
                                          strings.MKDIR,              `${ strings.COPY }:test`,
                                          `${ strings.SHELL }:coverage` ]);

  // run test_package: pack build/ into dist/, install the tgz into an empty
  // project twice (the current and the lowest supported versions of the peer
  // dependencies) and run the plugin there; run build first. mocha starts with
  // shell, not nyc_mocha: this plugin does not test itself with its own task
  grunt.registerTask( strings.TESTPACKAGE, [ strings.DIST,
                                             `${ strings.CLEAN    }:${ strings.PACKAGE }`,
                                             `${ strings.CALL_NPM }:${ strings.CURRENT }`,
                                             `${ strings.CALL_NPM }:${ strings.LOWEST  }`,
                                             `${ strings.SHELL    }:${ strings.PACKAGE }` ]);

};
