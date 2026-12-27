/**
 *  src/test/templates/package/esm/triple.spec.js: grunt-nyc-mocha
 *
 *  Passing test that imports an ES module, in the empty project of the task
 *  "test_package".
 *
 *//*
 *  Issues:
 *  - #176 docs: that nyc does not measure imported ES modules is not documented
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

const assert = require( "node:assert" );

describe( "triple.spec.js", () => {
  it( "run with an ES module", ( done ) => {
    import( "./triple.mjs" )
      .then(({ triple }) => { assert.strictEqual( triple( 14 ), 42 ); done(); })
      .catch(( error ) => { done( error ); });
  });
});
