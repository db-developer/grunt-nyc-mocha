/**
 *  src/test/templates/package/packages/a/src/lib/partial.js: grunt-nyc-mocha
 *
 *  Module of the sub-project in the empty project of the task
 *  "test_package": its test calls one of the two functions.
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
module.exports.triple = function triple( value ) {
  return 3 * value;
};

module.exports.third = function third( value ) {
  return value / 3;
};
