/**
 *  © 2020, db-developer.
 *  Licensed under the MIT license.
 */
"use strict";

const path          = require( "path"            );
const strings       = require( "./.config/strings" );

const env = {
  APIDIR:       path.join( `${ strings.DOCS }`, `${ strings.API }.md`  ),
  BUILDDIR:     `${ strings.BUILD }`,
  CONFDIR:      `${ strings.DOT   }${ strings.CONFIG }`,
  COVERAGEDIR:  path.join( `${ strings.DIST  }`, `${ strings.COVERAGE }` ),
  DOCSDIR:      `${ strings.DOCS  }`,
  DISTDIR:      `${ strings.DIST  }`,
  LIBDIR:       path.join( `${ strings.SRC   }`, `${ strings.LIB }`     ),
  SCRITPSDIR:   path.join( `${ strings.SRC   }`, `${ strings.SCRIPTS }` ),
  SRCDIR:       `${ strings.SRC   }`,
  STRINGS:      strings,
  TASKSDIR:     path.join( `${ strings.SRC   }`, `${ strings.TASKS }`   ),
  TEMPLATEDIR:  path.join( `${ strings.SRC   }`, `${ strings.TEST  }`, `${ strings.TEMPLATES }` ),
  TESTDIR:      path.join( `${ strings.SRC   }`, `${ strings.TEST  }`, `${ strings.LIB }` ),
  TMPDIR:       path.join( `${ strings.SRC   }`, `${ strings.TEST  }`, `${ strings.TMP }` )
};

const GRUNTCONFDIR = path.join( process.cwd(), env.CONFDIR, strings.GRUNT );

module.exports = function( grunt ) {

  require( "load-grunt-config" )( grunt, { configPath: GRUNTCONFDIR, data: env });
  require( "load-grunt-tasks"  )( grunt );

  // run lint and all tests by default before packaging
  grunt.registerTask( strings.ALL,      [ strings.TEST, strings.DOCS, strings.BUILD,
                                          strings.DIST, strings.DEPLOY ]);

  // run lint and all tests by default before packaging
  grunt.registerTask( strings.BUILD,    [ strings.ESLINT,   `${ strings.CLEAN }:build`,
                                          strings.MKDIR,    `${ strings.COPY  }:build`,
                                          strings.JSONFILE, strings.BUILDRO ]);

  // run rollup (there can be targets for webpack and rollup, but for now just rollup)
  grunt.registerTask( strings.BUILDRO,  [ strings.ROLLUP ]);

  // run coverage (used by the CI and release workflows)
  grunt.registerTask( strings.COVERAGE, [ `${ strings.SHELL }:coverage` ]);

  // run default
  grunt.registerTask( strings.DEFAULT,  [ strings.ALL ]);

  // run deploy: copy current.tgz from dist to _packages_ current.tgz & latest.tgz
  grunt.registerTask( strings.DEPLOY,   [ `${ strings.COPY }:deploy` ]);

  // run dist: clean dist and pack build into dist
  grunt.registerTask( strings.DIST,     [ `${ strings.CLEAN }:dist`,  `${ strings.CALL_NPM }:pack` ]);

  // run docs
  grunt.registerTask( strings.DOCS,     [ strings.ESLINT, `${ strings.CLEAN }:docs`, strings.JSDOC2MD ]);

  // run test
  // clean: named targets only; clean:docs belongs to the docs task
  grunt.registerTask( strings.TEST,     [ strings.CHKOUTDATED,        strings.ESLINT,
                                          `${ strings.CLEAN }:build`, `${ strings.CLEAN }:coverage`,
                                          `${ strings.CLEAN }:dist`,
                                          strings.MKDIR,              `${ strings.COPY }:test`,
                                          `${ strings.SHELL }:test` ]);

};
