/**
 *  src/lib/tasks/index.js: grunt-nyc-mocha
 *
 *  Interface of the tasks modules: runs the task `nyc_mocha`.
 *  It is not part of the public interface and may change without notice.
 *
 *  @module grunt-nyc-mocha/tasks
 *
 *//*
 *  Issues:
 *  - initial implementation (before issues were tracked)
 *  - #56 docs: link doc comments by name path instead of page paths
 *  - #126 docs: unify the file headers and remove outdated comments
 *  - #135 test: check the exports of the index modules completely and correct a comment and a title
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

const nycmocha = require( "./nycmocha" );

/**
 *  Runs the task `nyc_mocha` for the current target.
 *
 *  @see Function [runTask]{@link module:grunt-nyc-mocha/tasks/nycmocha.runTask}
 *       published by module nycmocha for a detailed function description.
 *
 *  @function module:grunt-nyc-mocha/tasks.runTask
 *  @param    {grunt} grunt
 */
module.exports.runTask = nycmocha.runTask;
