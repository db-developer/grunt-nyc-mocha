/**
 *  © 2019 - 2026, db-developer.
 *  Licensed under the MIT license.
 */
// Rollup configuration of the build (task call_rollup, #61). The input and
// the output file are set by the task configuration (.config/grunt/call_rollup.js,
// option "override"), which takes them from the directories of the Gruntfile.
const commonjs  = require( "@rollup/plugin-commonjs" );

module.exports  = {
  external:   [ "node:fs", "node:path", "node:util" ],   // the Node.js modules used in src/lib/
  plugins:    [ commonjs()],
  output: {
    format:     "cjs"
  }
};
