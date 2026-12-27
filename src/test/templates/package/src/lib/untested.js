/**
 *  src/test/templates/package/src/lib/untested.js: grunt-nyc-mocha
 *
 *  Module that no test loads, in the empty project of the task
 *  "test_package": it counts only with the option 'nyc.all'.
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

module.exports.half = function half( value ) {
  return value / 2;
};
