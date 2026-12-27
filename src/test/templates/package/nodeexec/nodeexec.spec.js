/**
 *  src/test/templates/package/nodeexec/nodeexec.spec.js: grunt-nyc-mocha
 *
 *  Test in the empty project of the task "test_package" that passes only if
 *  it runs with the Node.js of the option 'node.exec'.
 *
 *//*
 *  Issues:
 *  - #170 fix: node.exec does not apply to the tests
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
const path   = require( "node:path"   );
const { double } = require( "../src/lib/covered" );

describe( "nodeexec.spec.js", () => {
  it( "run by mynode", () => {
    assert.strictEqual( path.parse( process.execPath ).name, "mynode" );
    assert.strictEqual( double( 21 ), 42 );
  });
});
