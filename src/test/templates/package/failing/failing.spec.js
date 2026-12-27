/**
 *  src/test/templates/package/failing/failing.spec.js: grunt-nyc-mocha
 *
 *  Failing test in the empty project of the task "test_package".
 *
 *//*
 *  Issues:
 *  - #74 ci: test the packed plugin with the current and the lowest peer dependencies (test_package)
 *  - #126 docs: unify the file headers and remove outdated comments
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

describe( "failing.spec.js", () => {
  it( "fails on purpose", () => {
    assert.fail( "failed on purpose" );
  });
});
