/**
 *  src/test/templates/package/packages/b/test/slow/slow.spec.js: grunt-nyc-mocha
 *
 *  Failing test of a sub-project in the empty project of the task
 *  "test_package". The ignore patterns of mocha have to leave it out.
 *
 *//*
 *  Issues:
 *  - #169 fix: with cwd, the ignore patterns of mocha have no effect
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

describe( "slow.spec.js", () => {
  it( "must be ignored", () => { throw new Error( "mocha did not ignore this test" ); });
});
