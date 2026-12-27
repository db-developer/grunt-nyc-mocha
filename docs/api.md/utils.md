
<br><a name="module_grunt-nyc-mocha/utils"></a>

## grunt-nyc-mocha/utils
> src/lib/utils.js: grunt-nyc-mocha
> 
>  Helper functions of the options and tasks modules: checks of option values,
>  the paths of nyc and mocha, the raw data of nyc, and the errors of a failed
>  start or run.
>  It is not part of the public interface and may change without notice.


* [grunt-nyc-mocha/utils](#module_grunt-nyc-mocha/utils)
    * _static_
        * [.KINDS](#module_grunt-nyc-mocha/utils.KINDS) : <code>Object.&lt;string, {expected: string, test: function()}&gt;</code>
        * [.invalid(path, expected, value)](#module_grunt-nyc-mocha/utils.invalid) ⇒ <code>TypeError</code>
        * [.isUnset(value)](#module_grunt-nyc-mocha/utils.isUnset) ⇒ <code>boolean</code>
        * [.object([value], path)](#module_grunt-nyc-mocha/utils.object) ⇒ <code>Object</code>
        * [.take(source, prefix, defaults, schema)](#module_grunt-nyc-mocha/utils.take) ⇒ <code>Object</code>
        * [.forEachOption(grunt, options, name, callback)](#module_grunt-nyc-mocha/utils.forEachOption)
        * [.getMochaPath([resolve])](#module_grunt-nyc-mocha/utils.getMochaPath) ⇒ <code>string</code>
        * [.resolveFirst(specifiers, [resolve])](#module_grunt-nyc-mocha/utils.resolveFirst) ⇒ <code>string</code>
        * [.getNYCPath([resolve])](#module_grunt-nyc-mocha/utils.getNYCPath) ⇒ <code>string</code>
        * [.isArray(value, name)](#module_grunt-nyc-mocha/utils.isArray) ⇒ <code>boolean</code>
        * [.isPlainObject(value)](#module_grunt-nyc-mocha/utils.isPlainObject) ⇒ <code>boolean</code>
        * [.toSpawnError(error, [cwd])](#module_grunt-nyc-mocha/utils.toSpawnError) ⇒ <code>Error</code>
        * [.toExitError(error, [child])](#module_grunt-nyc-mocha/utils.toExitError) ⇒ <code>Error</code>
        * [.isUnmeasured(dir, since)](#module_grunt-nyc-mocha/utils.isUnmeasured) ⇒ <code>boolean</code>
    * _inner_
        * [~FUNCTION](#module_grunt-nyc-mocha/utils..FUNCTION) : <code>string</code>
        * [~TAG_NAME](#module_grunt-nyc-mocha/utils..TAG_NAME) : <code>string</code>
        * [~ERROR_PEER_DEPENDENCY_MOCHA](#module_grunt-nyc-mocha/utils..ERROR_PEER_DEPENDENCY_MOCHA) : <code>string</code>
        * [~ERROR_PEER_DEPENDENCY_NYC](#module_grunt-nyc-mocha/utils..ERROR_PEER_DEPENDENCY_NYC) : <code>string</code>
        * [~ERROR_MISSING_CALLBACK](#module_grunt-nyc-mocha/utils..ERROR_MISSING_CALLBACK) : <code>string</code>
        * [~MSG_SKIPPING_ARRAY](#module_grunt-nyc-mocha/utils..MSG_SKIPPING_ARRAY) : <code>string</code>
        * [~MSG_ARRAY_EXPECTED](#module_grunt-nyc-mocha/utils..MSG_ARRAY_EXPECTED) : <code>string</code>
        * [~MSG_SPECIFIERS_EXPECTED](#module_grunt-nyc-mocha/utils..MSG_SPECIFIERS_EXPECTED) : <code>string</code>
        * [~PATHS_BIN_MOCHA](#module_grunt-nyc-mocha/utils..PATHS_BIN_MOCHA) : <code>Array.&lt;string&gt;</code>
        * [~PATH_BIN_NYC](#module_grunt-nyc-mocha/utils..PATH_BIN_NYC) : <code>string</code>


<br><a name="module_grunt-nyc-mocha/utils.KINDS"></a>

### grunt-nyc-mocha/utils.KINDS : <code>Object.&lt;string, {expected: string, test: function()}&gt;</code>
> The kinds of option values (#111): for each kind the valid values, as the
>  error message names them, and the test for them. `null` and `undefined`
>  pass no test. `false`, which means "not set" for every kind but
>  `boolean`, is handled by `take`.


<br><a name="module_grunt-nyc-mocha/utils.invalid"></a>

### grunt-nyc-mocha/utils.invalid(path, expected, value) ⇒ <code>TypeError</code>
> Returns the error for an invalid option value.

**Returns**: <code>TypeError</code> - The error with the message
                               `Invalid value for option '<path>': expected <expected>, got <value>`;
                               `value` is shown as `util.inspect` shows it,
                               `null` and `undefined` in `path` and
                               `expected` as text  

| Param | Type | Description |
| --- | --- | --- |
| path | <code>string</code> | The path of the option, e.g. `mocha.color` |
| expected | <code>string</code> | The valid values, e.g. `true or false` |
| value | <code>\*</code> | The invalid value |


<br><a name="module_grunt-nyc-mocha/utils.isUnset"></a>

### grunt-nyc-mocha/utils.isUnset(value) ⇒ <code>boolean</code>
> Returns whether `value` means "not set" for every kind of option.

**Returns**: <code>boolean</code> - `true` for `undefined` and `null`, `false` for
                          anything else  

| Param | Type | Description |
| --- | --- | --- |
| value | <code>\*</code> | The value to test |


<br><a name="module_grunt-nyc-mocha/utils.object"></a>

### grunt-nyc-mocha/utils.object([value], path) ⇒ <code>Object</code>
> Returns the option object `value`, e.g. the section `nyc`.

**Returns**: <code>Object</code> - `value` itself if it is a plain object; a new
                                 `{ }` if it is `null`, `undefined` or `false`  
**Throws**:

- <code>TypeError</code> If `value` is anything else (see `invalid`)


| Param | Type | Description |
| --- | --- | --- |
| [value] | <code>Object</code>, <code>false</code> | The value of the option |
| path | <code>string</code> | The path of the option, named in the error |


<br><a name="module_grunt-nyc-mocha/utils.take"></a>

### grunt-nyc-mocha/utils.take(source, prefix, defaults, schema) ⇒ <code>Object</code>
> Copies the known keys of `schema` from `source` into `defaults`, after
>  checking their values. `undefined` and `null` keep the default, as does
>  `false` for every kind but `boolean`. Unknown keys of `source` are
>  ignored, arrays are copied.

**Returns**: <code>Object</code> - `defaults` with the set values of `source`  
**Throws**:

- <code>TypeError</code> If a value of `source` is invalid for its
                               kind (see `invalid`); also if `source` or
                               `schema` is `null` or `undefined`, or if
                               `defaults` is and a value is set


| Param | Type | Description |
| --- | --- | --- |
| source | <code>Object</code> | The options to take the values from |
| prefix | <code>string</code> | Put in front of a key in the error message,                                e.g. `mocha.`; `null` and `undefined` as text |
| defaults | <code>Object</code> | The defaults; changed and returned |
| schema | <code>Object.&lt;string, string&gt;</code> | The known keys and their kinds                                (see `KINDS`) |


<br><a name="module_grunt-nyc-mocha/utils.forEachOption"></a>

### grunt-nyc-mocha/utils.forEachOption(grunt, options, name, callback)
> Iterates over an option array and invokes a callback for each element.
> 
>  This helper is intended for Grunt task implementations where configuration
>  properties may optionally contain arrays of items that should be processed
>  sequentially.
> 
>  The function validates that `options` is an Array using the internal
>  `isArray` utility. If validation fails, a `TypeError` is thrown.
> 
>  If the array is empty, iteration is skipped and a diagnostic message is
>  written via `grunt.verbose.ok` indicating that the corresponding option
>  was intentionally ignored.

**Throws**:

- <code>TypeError</code> If `options` is not an Array.
- <code>TypeError</code> If `callback` is not a function.


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>Object</code> | The active Grunt instance. Only                             `grunt.verbose.ok` is used for optional                             diagnostic output. |
| options | <code>\*</code> | The value expected to contain the option array.                             Must be an Array. |
| name | <code>string</code> | Logical name of the configuration property                             represented by `options`. Used for diagnostics                             and validation messages. |
| callback | <code>function</code> | Function invoked for each element of `options`.                             Receives the standard `Array.prototype.forEach`                             arguments (`element`, `index`, `array`). |


<br><a name="module_grunt-nyc-mocha/utils.getMochaPath"></a>

### grunt-nyc-mocha/utils.getMochaPath([resolve]) ⇒ <code>string</code>
> Resolves and returns the filesystem path to the `mocha` executable.
> 
>  This utility attempts to locate the Mocha test runner using Node.js
>  module resolution via `require.resolve`. The resolved path typically
>  points to the start script located in the `bin` directory of the
>  installed `mocha` package within the current project's dependency
>  tree.
> 
>  The returned path can be used by Grunt tasks or other automation
>  utilities to spawn or execute Mocha programmatically (for example
>  when running tests as part of a build pipeline).
> 
>  The candidates are tried in order: `mocha/bin/mocha.js` (mocha 10 and
>  later) and `mocha/bin/mocha` (mocha 7 to 9).
> 
>  If the `mocha` package cannot be resolved, the function throws a
>  descriptive Error indicating that the required peer dependency
>  is missing. The original resolution error is preserved and attached
>  as the `cause` property to aid debugging.
> 
>  Notes:
>   - Error handling is intentionally delegated to the calling Grunt
>     task or higher-level orchestration logic.

**Returns**: <code>string</code> - The absolute filesystem path to the resolved Mocha
                   executable start script.  
**Throws**:

- <code>Error</code> Thrown if the `mocha` executable cannot be resolved.
                   This usually indicates that the `mocha` package is 
                   not installed or not available in the current module
                   resolution context.


| Param | Type | Description |
| --- | --- | --- |
| [resolve] | <code>function</code> | Resolves a module specifier;                    defaults to `require.resolve`. |


<br><a name="module_grunt-nyc-mocha/utils.resolveFirst"></a>

### grunt-nyc-mocha/utils.resolveFirst(specifiers, [resolve]) ⇒ <code>string</code>
> Resolves a list of module specifiers in order and returns the path of
>  the first one that can be resolved.
> 
>  Used to locate start scripts whose location differs between versions
>  of a package (e.g. `mocha/bin/mocha.js` vs. `mocha/bin/mocha`).

**Returns**: <code>string</code> - The resolved path of the first resolvable specifier.  
**Throws**:

- <code>TypeError</code> If `specifiers` is not a non-empty array.
- <code>Error</code> The resolution error of the last specifier, if no
                      specifier can be resolved.


| Param | Type | Description |
| --- | --- | --- |
| specifiers | <code>Array.&lt;string&gt;</code> | Module specifiers, tried in order. |
| [resolve] | <code>function</code> | Resolver with the signature of                                        `require.resolve`; defaults to                                        `require.resolve` if `null` or                                        `undefined`. |

**Example**  
```js
resolveFirst([ "mocha/bin/mocha.js", "mocha/bin/mocha" ])
   // => ".../node_modules/mocha/bin/mocha" (mocha 7 to 9)

 
```

<br><a name="module_grunt-nyc-mocha/utils.getNYCPath"></a>

### grunt-nyc-mocha/utils.getNYCPath([resolve]) ⇒ <code>string</code>
> Resolves and returns the filesystem path to the `nyc` executable.
> 
>  This helper attempts to locate the `nyc` binary using Node.js module
>  resolution (`require.resolve`). The resolved path typically points to
>  the start script located in the `nyc` package's `bin` directory within
>  the current project's dependency tree.
> 
>  The function is intended for use by Grunt tasks or internal utilities
>  that need to programmatically invoke `nyc` (for example, when spawning
>  coverage processes or delegating test execution with instrumentation).
> 
>  If the `nyc` package cannot be resolved, the function throws an Error
>  indicating that the required peer dependency is missing. The original
>  resolution error is attached as the `cause` property to preserve the
>  underlying diagnostic information.
> 
>  Note:
>   - Error handling is intentionally delegated to the calling Grunt
>     task or higher-level orchestration logic.

**Returns**: <code>string</code> - The absolute filesystem path to the resolved `nyc`
                   executable start script.  
**Throws**:

- <code>Error</code> Thrown if the `nyc` executable cannot be resolved.
                   This typically indicates that the `nyc` package is 
                   not installed or not accessible from the current 
                   module resolution context.


| Param | Type | Description |
| --- | --- | --- |
| [resolve] | <code>function</code> | Resolves a module specifier;                    defaults to `require.resolve`. |


<br><a name="module_grunt-nyc-mocha/utils.isArray"></a>

### grunt-nyc-mocha/utils.isArray(value, name) ⇒ <code>boolean</code>
> Validates that the provided value is an Array.
> 
>  If the value is an Array, the function returns `true`. Otherwise, a
>  `TypeError` is thrown with a descriptive message indicating which
>  parameter failed validation.
> 
>  Error handling is intentionally delegated to the calling Grunt task
>  or higher-level control flow.

**Returns**: <code>boolean</code> - Returns `true` if `value` is an Array.  
**Throws**:

- <code>TypeError</code> Thrown if `value` is not an Array.


| Param | Type | Description |
| --- | --- | --- |
| value | <code>\*</code> | The value to validate. |
| name | <code>string</code> | The logical name of the parameter being                               validated. This value is inserted into                              the error message to improve diagnostics. |


<br><a name="module_grunt-nyc-mocha/utils.isPlainObject"></a>

### grunt-nyc-mocha/utils.isPlainObject(value) ⇒ <code>boolean</code>
> Determines whether the given value is a plain object literal.
> 
>  This function strictly detects plain object literals (e.g. `{ ... }`).
>  It excludes arrays, dates, maps, sets, class instances, buffers,
>  and all other non-plain object types.
> 
>  ⚠ Objects created via `Object.create(null)` are NOT considered plain
>  objects by this implementation because their prototype is `null`.
> 
>  Note: 
>   - Because the code relies on constructs like 'a || {}',
>     handling objects created with 'Object.create(null)' is not required.

**Returns**: <code>boolean</code> - Returns `true` if `value` is a non-null object whose
                     prototype is exactly `Object.prototype`; otherwise `false`.  

| Param | Type | Description |
| --- | --- | --- |
| value | <code>\*</code> | The value to test. |

**Example**  
```js
isPlainObject({})                  // true
   isPlainObject(Object.create(null)) // false
   isPlainObject([])                  // false
   isPlainObject(new Date())          // false

 
```

<br><a name="module_grunt-nyc-mocha/utils.toSpawnError"></a>

### grunt-nyc-mocha/utils.toSpawnError(error, [cwd]) ⇒ <code>Error</code>
> Returns the error to report if the start of a process failed (#123).
> 
>  Node.js reports a missing working directory as ENOENT of the command, not
>  of the directory. If `cwd` is the reason, the returned error names it and
>  keeps the original error in `cause`; any other error is returned unchanged.

**Returns**: <code>Error</code> - A new error if `error` comes from the operating
                         system (`syscall`) and `cwd` does not exist or is
                         no directory; otherwise `error`  
**Throws**:

- <code>TypeError</code> If `error` is `null` or `undefined`


| Param | Type | Description |
| --- | --- | --- |
| error | <code>Error</code> | The error of the start |
| [cwd] | <code>string</code> | The working directory of the process |


<br><a name="module_grunt-nyc-mocha/utils.toExitError"></a>

### grunt-nyc-mocha/utils.toExitError(error, [child]) ⇒ <code>Error</code>
> Returns the error to report if nyc and mocha were started, but failed (#123).
> 
>  The message of Grunt is the captured output of stderr, which is always
>  empty here: the task runs with `stdio: "inherit"` or `"ignore"`. The
>  returned error names the command and the exit code or the signal that
>  ended the process, and keeps the original error in `cause`. The arguments
>  of the command are left out on purpose; `grunt --verbose` prints them.

**Returns**: <code>Error</code> - A new error; `error` unchanged without `child`
                           (Grunt did not find the command)  

| Param | Type | Description |
| --- | --- | --- |
| error | <code>Error</code> | The error of Grunt |
| [child] | <code>Object</code> | The child process that `grunt.util.spawn` returned |


<br><a name="module_grunt-nyc-mocha/utils.isUnmeasured"></a>

### grunt-nyc-mocha/utils.isUnmeasured(dir, since) ⇒ <code>boolean</code>
> Determines from the raw data of nyc whether a run measured no file (#155).
>  nyc writes one `.json` file per process, and `{}` if it measured nothing.
> 
>  The function answers `true` only if it is sure. Data of an earlier run counts
>  as measured, because nyc reports it together with that of the current run.

**Returns**: <code>boolean</code> - `true` if nyc wrote data since the start and no file in
                          the folder holds coverage; `false` if one does, if there
                          is no new file, if the folder cannot be read, or if a
                          parameter is missing  

| Param | Type | Description |
| --- | --- | --- |
| dir | <code>string</code> | The folder for the raw data of nyc |
| since | <code>number</code> | The start of the run in milliseconds, see `Date.now()` |


<br><a name="module_grunt-nyc-mocha/utils..FUNCTION"></a>

### grunt-nyc-mocha/utils~FUNCTION : <code>string</code>

<br><a name="module_grunt-nyc-mocha/utils..TAG_NAME"></a>

### grunt-nyc-mocha/utils~TAG\_NAME : <code>string</code>
> A 'tag' that should be replaced by a function or parameter name.


<br><a name="module_grunt-nyc-mocha/utils..ERROR_PEER_DEPENDENCY_MOCHA"></a>

### grunt-nyc-mocha/utils~ERROR\_PEER\_DEPENDENCY\_MOCHA : <code>string</code>
> A human-readable error message indicating that the `mocha`
>  package is required but not installed.


<br><a name="module_grunt-nyc-mocha/utils..ERROR_PEER_DEPENDENCY_NYC"></a>

### grunt-nyc-mocha/utils~ERROR\_PEER\_DEPENDENCY\_NYC : <code>string</code>
> A human-readable error message indicating that the `nyc`
>  package is required but not installed.


<br><a name="module_grunt-nyc-mocha/utils..ERROR_MISSING_CALLBACK"></a>

### grunt-nyc-mocha/utils~ERROR\_MISSING\_CALLBACK : <code>string</code>
> Error message used when a required callback parameter is missing
>  or not of type `Function`.
> 
>  The placeholder [TAG_NAME](#module_grunt-nyc-mocha/utils..TAG_NAME) is replaced with the logical name
>  of the option array for which the callback was expected.


<br><a name="module_grunt-nyc-mocha/utils..MSG_SKIPPING_ARRAY"></a>

### grunt-nyc-mocha/utils~MSG\_SKIPPING\_ARRAY : <code>string</code>
> A human-readable log message indicating that the iteration
>  of an array was skipped.


<br><a name="module_grunt-nyc-mocha/utils..MSG_ARRAY_EXPECTED"></a>

### grunt-nyc-mocha/utils~MSG\_ARRAY\_EXPECTED : <code>string</code>
> Human-readable error message used when a function argument is expected
>  to be an Array but a different type was provided.


<br><a name="module_grunt-nyc-mocha/utils..MSG_SPECIFIERS_EXPECTED"></a>

### grunt-nyc-mocha/utils~MSG\_SPECIFIERS\_EXPECTED : <code>string</code>

<br><a name="module_grunt-nyc-mocha/utils..PATHS_BIN_MOCHA"></a>

### grunt-nyc-mocha/utils~PATHS\_BIN\_MOCHA : <code>Array.&lt;string&gt;</code>
> Candidate start scripts of mocha, in the order they are tried:
>  `bin/mocha.js` (mocha 10 and later), `bin/mocha` (mocha 7 to 9).
> 
>  `bin/_mocha` (mocha 11 and earlier) is left out on purpose: it ignores
>  options of Node.js, e.g. `--expose-gc` (#168).


<br><a name="module_grunt-nyc-mocha/utils..PATH_BIN_NYC"></a>

### grunt-nyc-mocha/utils~PATH\_BIN\_NYC : <code>string</code>

<!-- markdownlint-disable-file -->
