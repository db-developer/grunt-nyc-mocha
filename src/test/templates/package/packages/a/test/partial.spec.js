/**
 *  src/test/templates/package/packages/a/test/partial.spec.js: grunt-nyc-mocha
 *
 *  Passing test of the sub-project in the empty project of the task
 *  "test_package".
 *
 *//*
 *  Issues:
 *  - #137 fix: with cwd, nyc measures no files or mocha finds no test files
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
const { triple } = require( "../src/lib/partial" );

describe( "partial.spec.js", () => {
  it( "run in the sub-project", () => {
    assert.strictEqual( triple( 14 ), 42 );
  });
});
