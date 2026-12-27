/**
 *  Passing test in the empty project of the task "test_package".
 */
"use strict";

const assert = require( "node:assert" );
const { double } = require( "../lib/covered" );

describe( "covered.spec.js", () => {
  it( "run by the packed grunt-nyc-mocha", () => {
    assert.strictEqual( double( 21 ), 42 );
  });
});
