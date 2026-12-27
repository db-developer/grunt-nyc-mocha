/**
 *  src/test/templates/package/nodeflag/nodeflag.spec.js: grunt-nyc-mocha
 *
 *  Test in the empty project of the task "test_package" that passes only if
 *  its process got the option --expose-gc of Node.js.
 *
 *//*
 *  Issues:
 *  - #168 fix: options of Node.js in mocha.opts have no effect with mocha 11 and earlier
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
const { double } = require( "../src/lib/covered" );

describe( "nodeflag.spec.js", () => {
  it( "run with --expose-gc", () => {
    assert.strictEqual( typeof global.gc, "function" );
    assert.strictEqual( double( 21 ), 42 );
  });
});
