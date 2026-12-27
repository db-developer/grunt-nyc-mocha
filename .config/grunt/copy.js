/**
 *  © 2019 - 2026, db-developer.
 *  Licensed under the MIT license.
 */

module.exports  = function ( grunt, options ) {
  return {
    build: {
      files: [
        {
          src:  [ "AI.md", "CHANGELOG.md", "LICENSE", "README.md" ],
          dest: `${ options.BUILDDIR }/`
        },{
          expand: true,
          flatten: true,
          filter: "isFile",
          src:  [ `${ options.TASKSDIR }/*.js` ],
          dest: `${ options.BUILDDIR }/tasks/`
        },{
          expand: true,
          flatten: true,
          filter: "isFile",
          src:  [ `${ options.SCRITPSDIR }/*.js` ],
          dest: `${ options.BUILDDIR }/scripts/`
        }
      ]
    },
    test: {
      expand: true,
      cwd:    `${ options.TEMPLATEDIR }/`,
      src:    `*`,
      dest:   `${ options.TMPDIR }/`
    }
  }
};
