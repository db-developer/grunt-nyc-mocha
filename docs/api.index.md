# API Index

## Modules

* [grunt-nyc-mocha](api.md/index.md#module_grunt-nyc-mocha)
    * _static_
        * [.createTaskFunction(grunt, [run])](api.md/index.md#module_grunt-nyc-mocha.createTaskFunction) ⇒ <code>function</code>
        * [.registerMultiTask(grunt)](api.md/index.md#module_grunt-nyc-mocha.registerMultiTask) ⇒ <code>void</code>
    * _inner_
        * [~MSG_GRUNT_EXPECTED](api.md/index.md#module_grunt-nyc-mocha..MSG_GRUNT_EXPECTED) : <code>string</code>
* [grunt-nyc-mocha/constants](api.md/constants.md#module_grunt-nyc-mocha/constants)
    * [.TASKNAME](api.md/constants.md#module_grunt-nyc-mocha/constants.TASKNAME) : <code>string</code>
    * [.TASKDESCRIPTION](api.md/constants.md#module_grunt-nyc-mocha/constants.TASKDESCRIPTION) : <code>string</code>
* [grunt-nyc-mocha/options](api.md/options/index.md#module_grunt-nyc-mocha/options)
    * [.toArgs(grunt, task)](api.md/options/index.md#module_grunt-nyc-mocha/options.toArgs) ⇒ <code>Object</code>
* [grunt-nyc-mocha/options/builder](api.md/options/builder.md#module_grunt-nyc-mocha/options/builder)
    * [.nodeOptionsToArgs(grunt, options)](api.md/options/builder.md#module_grunt-nyc-mocha/options/builder.nodeOptionsToArgs) ⇒ <code>Array.&lt;string&gt;</code>
    * [.nycOptionsToArgs(grunt, options)](api.md/options/builder.md#module_grunt-nyc-mocha/options/builder.nycOptionsToArgs) ⇒ <code>Array.&lt;string&gt;</code>
    * [.mochaOptionsToArgs(grunt, options)](api.md/options/builder.md#module_grunt-nyc-mocha/options/builder.mochaOptionsToArgs) ⇒ <code>Array.&lt;string&gt;</code>
    * [.getPatterns(task)](api.md/options/builder.md#module_grunt-nyc-mocha/options/builder.getPatterns) ⇒ <code>Array.&lt;string&gt;</code>
    * [.getUnmatchedPatterns(grunt, task)](api.md/options/builder.md#module_grunt-nyc-mocha/options/builder.getUnmatchedPatterns) ⇒ <code>Array.&lt;string&gt;</code>
    * [.toArgsImpl(grunt, task, options)](api.md/options/builder.md#module_grunt-nyc-mocha/options/builder.toArgsImpl) ⇒ <code>Object</code>
* [grunt-nyc-mocha/options/defaults](api.md/options/defaults.md#module_grunt-nyc-mocha/options/defaults)
    * [.getMochaOptions()](api.md/options/defaults.md#module_grunt-nyc-mocha/options/defaults.getMochaOptions) ⇒ <code>object</code>
    * [.getNodeOptions()](api.md/options/defaults.md#module_grunt-nyc-mocha/options/defaults.getNodeOptions) ⇒ <code>object</code>
    * [.getNYCCoverageOptions()](api.md/options/defaults.md#module_grunt-nyc-mocha/options/defaults.getNYCCoverageOptions) ⇒ <code>object</code>
    * [.getNYCSourcemapOptions()](api.md/options/defaults.md#module_grunt-nyc-mocha/options/defaults.getNYCSourcemapOptions) ⇒ <code>object</code>
    * [.getNYCOptions()](api.md/options/defaults.md#module_grunt-nyc-mocha/options/defaults.getNYCOptions) ⇒ <code>object</code>
* [grunt-nyc-mocha/options/options](api.md/options/options.md#module_grunt-nyc-mocha/options/options)
    * [.getOptions()](api.md/options/options.md#module_grunt-nyc-mocha/options/options.getOptions) ⇒ <code>Object</code>
    * [.getDryrun([value])](api.md/options/options.md#module_grunt-nyc-mocha/options/options.getDryrun) ⇒ <code>boolean</code>
    * [.getUnknownOptions([taskopts])](api.md/options/options.md#module_grunt-nyc-mocha/options/options.getUnknownOptions) ⇒ <code>Array.&lt;string&gt;</code>
    * [.getTaskOptions(task, [grunt])](api.md/options/options.md#module_grunt-nyc-mocha/options/options.getTaskOptions) ⇒ <code>Object</code>
* [grunt-nyc-mocha/options/strings](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings)
    * [.ERROR_MSG_MISSING_GRUNT](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.ERROR_MSG_MISSING_GRUNT) : <code>string</code>
    * [.ERROR_MSG_MISSING_OPTIONS](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.ERROR_MSG_MISSING_OPTIONS) : <code>string</code>
    * [.ERROR_MSG_MISSING_TASK_I](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.ERROR_MSG_MISSING_TASK_I) : <code>string</code>
    * [.ERROR_MSG_MISSING_TASK_II](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.ERROR_MSG_MISSING_TASK_II) : <code>string</code>
    * [.OPTIONS_ALL](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_ALL) : <code>string</code>
    * [.OPTIONS_BAILOUT](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_BAILOUT) : <code>string</code>
    * [.OPTIONS_NO_BAILOUT](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_NO_BAILOUT) : <code>string</code>
    * [.OPTIONS_BRANCHES](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_BRANCHES) : <code>string</code>
    * [.OPTIONS_CHECK_COVERAGE](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_CHECK_COVERAGE) : <code>string</code>
    * [.OPTIONS_CLEAN](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_CLEAN) : <code>string</code>
    * [.OPTIONS_COLOR](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_COLOR) : <code>string</code>
    * [.OPTIONS_CWD](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_CWD) : <code>string</code>
    * [.OPTIONS_EXCLUDE](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_EXCLUDE) : <code>string</code>
    * [.OPTIONS_EXIT](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_EXIT) : <code>string</code>
    * [.OPTIONS_EXTENSION](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_EXTENSION) : <code>string</code>
    * [.OPTIONS_FUNCTIONS](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_FUNCTIONS) : <code>string</code>
    * [.OPTIONS_INCLUDE](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_INCLUDE) : <code>string</code>
    * [.OPTIONS_LINES](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_LINES) : <code>string</code>
    * [.OPTIONS_MOCHA_OPTS](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_MOCHA_OPTS) : <code>string</code>
    * [.OPTIONS_NODE_OPTS](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_NODE_OPTS) : <code>string</code>
    * [.OPTIONS_NYC_COVERAGE_REPORTER](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_COVERAGE_REPORTER) : <code>string</code>
    * [.OPTIONS_NYC_EXCLUDES](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_EXCLUDES) : <code>string</code>
    * [.OPTIONS_NYC_EXTENSIONS](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_EXTENSIONS) : <code>string</code>
    * [.OPTIONS_NYC_INCLUDES](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_INCLUDES) : <code>string</code>
    * [.OPTIONS_NYC_OPTS](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_OPTS) : <code>string</code>
    * [.OPTIONS_NYC_REQUIRES](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_REQUIRES) : <code>string</code>
    * [.OPTIONS_PER_FILE](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_PER_FILE) : <code>string</code>
    * [.OPTIONS_PRODUCE_SOURCEMAP](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_PRODUCE_SOURCEMAP) : <code>string</code>
    * [.OPTIONS_SOURCEMAP](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_SOURCEMAP) : <code>string</code>
    * [.OPTIONS_STATEMENTS](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_STATEMENTS) : <code>string</code>
    * [.OPTIONS_RECURSIVE](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_RECURSIVE) : <code>string</code>
    * [.OPTIONS_REPORT_DIR](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_REPORT_DIR) : <code>string</code>
    * [.OPTIONS_REPORTER](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_REPORTER) : <code>string</code>
    * [.OPTIONS_REQUIRE](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_REQUIRE) : <code>string</code>
    * [.OPTIONS_TEMP_DIR](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_TEMP_DIR) : <code>string</code>
    * [.OPTIONS_TIMEOUT](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_TIMEOUT) : <code>string</code>
    * [.OPTIONS_UI](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.OPTIONS_UI) : <code>string</code>
    * [.PROPERTY_COVERAGE](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.PROPERTY_COVERAGE) : <code>string</code>
    * [.REPORT_FORMAT_HTML](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.REPORT_FORMAT_HTML) : <code>string</code>
    * [.REPORT_FORMAT_LCOV](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.REPORT_FORMAT_LCOV) : <code>string</code>
    * [.REPORT_FORMAT_TEXT](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.REPORT_FORMAT_TEXT) : <code>string</code>
    * [.FALSE](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.FALSE) : <code>string</code>
    * [.TRUE](api.md/options/strings.md#module_grunt-nyc-mocha/options/strings.TRUE) : <code>string</code>
* [grunt-nyc-mocha/tasks](api.md/tasks/index.md#module_grunt-nyc-mocha/tasks)
    * [.runTask(grunt)](api.md/tasks/index.md#module_grunt-nyc-mocha/tasks.runTask)
* [grunt-nyc-mocha/tasks/nycmocha](api.md/tasks/nycmocha.md#module_grunt-nyc-mocha/tasks/nycmocha)
    * [.getMissingMessage(propertyname)](api.md/tasks/nycmocha.md#module_grunt-nyc-mocha/tasks/nycmocha.getMissingMessage) ⇒ <code>string</code>
    * [.execute(grunt, task, obj)](api.md/tasks/nycmocha.md#module_grunt-nyc-mocha/tasks/nycmocha.execute)
    * [.spawn(grunt, task, obj, cmd, args, [opts])](api.md/tasks/nycmocha.md#module_grunt-nyc-mocha/tasks/nycmocha.spawn) ⇒ <code>Promise.&lt;Object&gt;</code>
    * [.warnUnmeasured(grunt, opts, since)](api.md/tasks/nycmocha.md#module_grunt-nyc-mocha/tasks/nycmocha.warnUnmeasured) ⇒ <code>void</code>
    * [.runTask()](api.md/tasks/nycmocha.md#module_grunt-nyc-mocha/tasks/nycmocha.runTask) ⇒ <code>Promise</code>
* [grunt-nyc-mocha/utils](api.md/utils.md#module_grunt-nyc-mocha/utils)
    * _static_
        * [.KINDS](api.md/utils.md#module_grunt-nyc-mocha/utils.KINDS) : <code>Object.&lt;string, {expected: string, test: function()}&gt;</code>
        * [.invalid(path, expected, value)](api.md/utils.md#module_grunt-nyc-mocha/utils.invalid) ⇒ <code>TypeError</code>
        * [.isUnset(value)](api.md/utils.md#module_grunt-nyc-mocha/utils.isUnset) ⇒ <code>boolean</code>
        * [.object([value], path)](api.md/utils.md#module_grunt-nyc-mocha/utils.object) ⇒ <code>Object</code>
        * [.take(source, prefix, defaults, schema)](api.md/utils.md#module_grunt-nyc-mocha/utils.take) ⇒ <code>Object</code>
        * [.forEachOption(grunt, options, name, callback)](api.md/utils.md#module_grunt-nyc-mocha/utils.forEachOption)
        * [.getMochaPath([resolve])](api.md/utils.md#module_grunt-nyc-mocha/utils.getMochaPath) ⇒ <code>string</code>
        * [.resolveFirst(specifiers, [resolve])](api.md/utils.md#module_grunt-nyc-mocha/utils.resolveFirst) ⇒ <code>string</code>
        * [.getNYCPath([resolve])](api.md/utils.md#module_grunt-nyc-mocha/utils.getNYCPath) ⇒ <code>string</code>
        * [.isArray(value, name)](api.md/utils.md#module_grunt-nyc-mocha/utils.isArray) ⇒ <code>boolean</code>
        * [.isPlainObject(value)](api.md/utils.md#module_grunt-nyc-mocha/utils.isPlainObject) ⇒ <code>boolean</code>
        * [.toSpawnError(error, [cwd])](api.md/utils.md#module_grunt-nyc-mocha/utils.toSpawnError) ⇒ <code>Error</code>
        * [.toExitError(error, [child])](api.md/utils.md#module_grunt-nyc-mocha/utils.toExitError) ⇒ <code>Error</code>
        * [.isUnmeasured(dir, since)](api.md/utils.md#module_grunt-nyc-mocha/utils.isUnmeasured) ⇒ <code>boolean</code>
    * _inner_
        * [~FUNCTION](api.md/utils.md#module_grunt-nyc-mocha/utils..FUNCTION) : <code>string</code>
        * [~TAG_NAME](api.md/utils.md#module_grunt-nyc-mocha/utils..TAG_NAME) : <code>string</code>
        * [~ERROR_PEER_DEPENDENCY_MOCHA](api.md/utils.md#module_grunt-nyc-mocha/utils..ERROR_PEER_DEPENDENCY_MOCHA) : <code>string</code>
        * [~ERROR_PEER_DEPENDENCY_NYC](api.md/utils.md#module_grunt-nyc-mocha/utils..ERROR_PEER_DEPENDENCY_NYC) : <code>string</code>
        * [~ERROR_MISSING_CALLBACK](api.md/utils.md#module_grunt-nyc-mocha/utils..ERROR_MISSING_CALLBACK) : <code>string</code>
        * [~MSG_SKIPPING_ARRAY](api.md/utils.md#module_grunt-nyc-mocha/utils..MSG_SKIPPING_ARRAY) : <code>string</code>
        * [~MSG_ARRAY_EXPECTED](api.md/utils.md#module_grunt-nyc-mocha/utils..MSG_ARRAY_EXPECTED) : <code>string</code>
        * [~MSG_SPECIFIERS_EXPECTED](api.md/utils.md#module_grunt-nyc-mocha/utils..MSG_SPECIFIERS_EXPECTED) : <code>string</code>
        * [~PATHS_BIN_MOCHA](api.md/utils.md#module_grunt-nyc-mocha/utils..PATHS_BIN_MOCHA) : <code>Array.&lt;string&gt;</code>
        * [~PATH_BIN_NYC](api.md/utils.md#module_grunt-nyc-mocha/utils..PATH_BIN_NYC) : <code>string</code>

<!-- markdownlint-disable-file -->
