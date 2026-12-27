
<br><a name="module_grunt-nyc-mocha/options/builder"></a>

## grunt-nyc-mocha/options/builder
> src/lib/options/builder.js: grunt-nyc-mocha
> 
>  Builds the arguments for node, nyc and mocha from the options of a target.
>  It is not part of the public interface and may change without notice.


* [grunt-nyc-mocha/options/builder](#module_grunt-nyc-mocha/options/builder)
    * [.nodeOptionsToArgs(grunt, options)](#module_grunt-nyc-mocha/options/builder.nodeOptionsToArgs) ⇒ <code>Array.&lt;string&gt;</code>
    * [.nycOptionsToArgs(grunt, options)](#module_grunt-nyc-mocha/options/builder.nycOptionsToArgs) ⇒ <code>Array.&lt;string&gt;</code>
    * [.mochaOptionsToArgs(grunt, options)](#module_grunt-nyc-mocha/options/builder.mochaOptionsToArgs) ⇒ <code>Array.&lt;string&gt;</code>
    * [.getPatterns(task)](#module_grunt-nyc-mocha/options/builder.getPatterns) ⇒ <code>Array.&lt;string&gt;</code>
    * [.toArgsImpl(grunt, task, options)](#module_grunt-nyc-mocha/options/builder.toArgsImpl) ⇒ <code>Object</code>


<br><a name="module_grunt-nyc-mocha/options/builder.nodeOptionsToArgs"></a>

### grunt-nyc-mocha/options/builder.nodeOptionsToArgs(grunt, options) ⇒ <code>Array.&lt;string&gt;</code>
> Converts a set of Node.js options into a flat array of CLI arguments.
> 
>  This function is intended for internal use only and is exported solely
>  for unit testing during the build process. It assumes that its caller
>  has already ensured the presence of required parameters; additional
>  validation of the parameter content may be performed here in some cases.
> 
>  If `options.node.exec` is not set, it is set to `process.execPath`.

**Returns**: <code>Array.&lt;string&gt;</code> - A flat array of CLI arguments suitable for spawning a Node process.  

| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The active Grunt instance, used for optional logging. |
| options | <code>object</code> | An object-literal containing Node.js options to convert. |


<br><a name="module_grunt-nyc-mocha/options/builder.nycOptionsToArgs"></a>

### grunt-nyc-mocha/options/builder.nycOptionsToArgs(grunt, options) ⇒ <code>Array.&lt;string&gt;</code>
> Converts NYC options into a flat array of CLI arguments for spawning processes.
> 
>  This function is internal and exported only for unit testing during the build.
>  It assumes that its caller has already ensured the presence of required 
>  parameters; additional validation of the parameter content may be performed
>  here in some cases.
> 
>  Switches are passed with their value, e.g. `--check-coverage true`; only
>  `--all` is passed without one.

**Returns**: <code>Array.&lt;string&gt;</code> - A flat array of CLI arguments suitable for spawning NYC.  

| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The active Grunt instance, used for optional logging. |
| options | <code>object</code> | An object containing NYC CLI options to convert. |


<br><a name="module_grunt-nyc-mocha/options/builder.mochaOptionsToArgs"></a>

### grunt-nyc-mocha/options/builder.mochaOptionsToArgs(grunt, options) ⇒ <code>Array.&lt;string&gt;</code>
> Converts Mocha options into a flat array of CLI arguments for spawning processes.
> 
>  This function is internal and exported only for unit testing during the build.
>  It assumes that its caller has already ensured the presence of required 
>  parameters; additional validation of the parameter content may be performed
>  here in some cases.

**Returns**: <code>Array.&lt;string&gt;</code> - A flat array of CLI arguments suitable for spawning Mocha.  

| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The active Grunt instance, used for optional logging. |
| options | <code>object</code> | An object containing Mocha CLI options to convert. |


<br><a name="module_grunt-nyc-mocha/options/builder.getPatterns"></a>

### grunt-nyc-mocha/options/builder.getPatterns(task) ⇒ <code>Array.&lt;string&gt;</code>
> Returns the patterns that a target names for its test files, in all ways to
>  write the files of a Grunt target. They are read from the configuration of
>  the target: `task.files` is empty if a pattern with `expand` matches no file.

**Returns**: <code>Array.&lt;string&gt;</code> - The patterns; empty if the target names none.  

| Param | Type | Description |
| --- | --- | --- |
| task | <code>grunt.task</code> | The current Grunt task object. |


<br><a name="module_grunt-nyc-mocha/options/builder.toArgsImpl"></a>

### grunt-nyc-mocha/options/builder.toArgsImpl(grunt, task, options) ⇒ <code>Object</code>
> Converts grunt task-specific options for 'nyc_mocha' into a structured
>  set of CLI arguments for Node, NYC, and Mocha.
> 
>  This internal function combines the outputs of `nodeOptionsToArgs`,
>  `nycOptionsToArgs`, and `mochaOptionsToArgs`, then appends the test files
>  at the end, as required by Mocha.
> 
>  Grunt finds the test files relative to its own working directory. If
>  `options.cwd` is another directory, they are passed with absolute paths.
> 
>  If the patterns of the target match no file, mocha gets no test file and
>  decides itself which tests run. This is deprecated and logged (#140).

**Returns**: <code>Object</code> - An object with a flat array of CLI arguments
                                              and the original options object.  
**Throws**:

- <code>Error</code> Throws if `grunt`, `task`, or `options` are missing.


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The active Grunt instance, used for optional logging. |
| task | <code>grunt.task</code> | The current Grunt task object containing file info. |
| options | <code>object</code> | An object containing Node, NYC, and Mocha CLI options. |


<!-- markdownlint-disable-file -->
