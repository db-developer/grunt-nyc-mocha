/**
 *  Failing test in the empty project of the task "test_package".
 */
"use strict";

const assert = require( "node:assert" );

describe( "failing.spec.js", () => {
  it( "fails on purpose", () => {
    assert.fail( "failed on purpose" );
  });
});
