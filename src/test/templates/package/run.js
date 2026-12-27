/**
 *  src/test/templates/package/run.js: grunt-nyc-mocha
 *
 *  Starts Grunt in the empty project of the task "test_package". npm does
 *  not link the command "grunt" for every supported Grunt version, so the
 *  test runs "node run.js <task>" instead.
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

require( "grunt" ).cli();
