/**
 *  © 2020, db-developer.
 *  Licensed under the MIT license.
 */
const TGZSUFFIX = "*.tgz";

module.exports  = function ( grunt, options ) {
  return {
    distribute: {
      src:  TGZSUFFIX,
      dest: `${ options.DISTDIR }/`
    }
  };
};
