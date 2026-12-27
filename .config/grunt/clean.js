/**
 *  © 2019 - 2026, db-developer.
 *  Licensed under the MIT license.
 */

module.exports = function ( grunt, options ) {
  return {
    build: {
      src: [ `${ options.BUILDDIR }/` ]
    },
    coverage: {
      src: [ `${ options.COVERAGEDIR }/`, `${ options.TMPDIR }/` ]
    },
    dist: {
      src: [ `${ options.DISTDIR }/*.tgz` ]
    },
    docs: {   // generated API documentation only; hand-written files in docs/ stay
      src: [ `${ options.APIDIR }/`, `${ options.DOCSDIR }/api.index.md` ]
    },
    // the empty projects of the task "test_package"
    [ options.STRINGS.PACKAGE ]: {
      src: [ `${ options.PACKAGEDIR }/` ]
    }
  };
};
