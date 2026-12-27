/**
 *  src/test/templates/package/packages/b/-dash.spec.js: grunt-nyc-mocha
 *
 *  Passing test in the empty project of the task "test_package". Seen from the
 *  sub-project, its path starts with "-", like an option of mocha.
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

describe( "-dash.spec.js", () => {
  it( "run although its name starts with a dash", () => {});
});
