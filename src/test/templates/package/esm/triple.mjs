/**
 *  src/test/templates/package/esm/triple.mjs: grunt-nyc-mocha
 *
 *  ES module in the empty project of the task "test_package": nyc does not
 *  measure it, because the test loads it with 'import'.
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

export function triple( value ) {
  return value * 3;
}
