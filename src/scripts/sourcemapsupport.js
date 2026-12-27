/**
 *  src/scripts/sourcemapsupport.js: grunt-nyc-mocha
 *
 *  Public interface: script for the option `nyc.requires`. It loads
 *  source-map-support into the test process, so that stack traces name the
 *  lines of the original sources.
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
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

require( "source-map-support" ).install({ hookRequire: true });
