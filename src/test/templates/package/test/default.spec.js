/**
 *  src/test/templates/package/test/default.spec.js: grunt-nyc-mocha
 *
 *  Passing test in the default folder of mocha, './test', in the empty project
 *  of the task "test_package". mocha runs it if it gets no test file.
 *
 *//*
 *  Issues:
 *  - #140 feat: src without a matching file runs the default tests of mocha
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

describe( "default.spec.js", () => {
  it( "run by the default of mocha", () => { });
});
