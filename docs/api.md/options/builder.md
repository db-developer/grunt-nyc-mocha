
<br><a name="module_grunt-nyc-mocha/options/builder"></a>

## grunt-nyc-mocha/options/builder
> lib/options/builder.js: grunt-nyc-mocha/options/builder> >  Internal implementation of the argument building logic>  for grunt-nyc-mocha.> >  ⚠ This module is NOT part of the public API surface.>  It may change at any time without semver guarantees.> >  External consumers MUST use `grunt-nyc-mocha/options` instead.


* [grunt-nyc-mocha/options/builder](#module_grunt-nyc-mocha/options/builder)
    * [.nodeOptionsToArgs(grunt, options)](#module_grunt-nyc-mocha/options/builder.nodeOptionsToArgs) ⇒ <code>Array.&lt;string&gt;</code>
    * [.nycOptionsToArgs(grunt, options)](#module_grunt-nyc-mocha/options/builder.nycOptionsToArgs) ⇒ <code>Array.&lt;string&gt;</code>
    * [.mochaOptionsToArgs(grunt, options)](#module_grunt-nyc-mocha/options/builder.mochaOptionsToArgs) ⇒ <code>Array.&lt;string&gt;</code>
    * [.toArgsImpl(grunt, task, options)](#module_grunt-nyc-mocha/options/builder.toArgsImpl) ⇒ <code>Object</code>


<br><a name="module_grunt-nyc-mocha/options/builder.nodeOptionsToArgs"></a>

### grunt-nyc-mocha/options/builder.nodeOptionsToArgs(grunt, options) ⇒ <code>Array.&lt;string&gt;</code>
> Converts a set of Node.js options into a flat array of CLI arguments.> >  This function is intended for internal use only and is exported solely>  for unit testing during the build process. It assumes that its caller>  has already ensured the presence of required parameters; additional>  validation of the parameter content may be performed here in some cases.

**Returns**: <code>Array.&lt;string&gt;</code> - A flat array of CLI arguments suitable for spawning a Node process.  
**Todo**

- [ ] Consider removing option mutation once all usages are verified         to work without automatic defaulting of output paths.


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The active Grunt instance, used for optional logging. |
| options | <code>object</code> | An object-literal containing Node.js options to convert. |


<br><a name="module_grunt-nyc-mocha/options/builder.nycOptionsToArgs"></a>

### grunt-nyc-mocha/options/builder.nycOptionsToArgs(grunt, options) ⇒ <code>Array.&lt;string&gt;</code>
> Converts NYC options into a flat array of CLI arguments for spawning processes.> >  This function is internal and exported only for unit testing during the build.>  It assumes that its caller has already ensured the presence of required >  parameters; additional validation of the parameter content may be performed>  here in some cases.

**Returns**: <code>Array.&lt;string&gt;</code> - A flat array of CLI arguments suitable for spawning NYC.  
**Todo**

- [ ] Currently emits "--option true" for Boolean values for historical reasons.       In the future, this should be removed once all usages are verified to       work with either plain "--option" or "--option=true|false".


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The active Grunt instance, used for optional logging. |
| options | <code>object</code> | An object containing NYC CLI options to convert. |


<br><a name="module_grunt-nyc-mocha/options/builder.mochaOptionsToArgs"></a>

### grunt-nyc-mocha/options/builder.mochaOptionsToArgs(grunt, options) ⇒ <code>Array.&lt;string&gt;</code>
> Converts Mocha options into a flat array of CLI arguments for spawning processes.> >  This function is internal and exported only for unit testing during the build.>  It assumes that its caller has already ensured the presence of required >  parameters; additional validation of the parameter content may be performed>  here in some cases.

**Returns**: <code>Array.&lt;string&gt;</code> - A flat array of CLI arguments suitable for spawning Mocha.  
**Todo**

- [ ] Currently emits "--option true" for Booleans for historical reasons.         This should be removed in the future once all usages are verified         to work with plain "--option" or "--option=true|false".


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The active Grunt instance, used for optional logging. |
| options | <code>object</code> | An object containing Mocha CLI options to convert. |


<br><a name="module_grunt-nyc-mocha/options/builder.toArgsImpl"></a>

### grunt-nyc-mocha/options/builder.toArgsImpl(grunt, task, options) ⇒ <code>Object</code>
> Converts grunt task-specific options for 'nyc_mocha' into a structured>  set of CLI arguments for Node, NYC, and Mocha.> >  This internal function combines the outputs of `nodeOptionsToArgs`,>  `nycOptionsToArgs`, and `mochaOptionsToArgs`, then appends the test files>  at the end, as required by Mocha.

**Returns**: <code>Object</code> - An object with a flat array of CLI arguments                                              and the original options object.  
**Throws**:

- <code>Error</code> Throws if `grunt`, `task`, or `options` are missing.


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The active Grunt instance, used for optional logging. |
| task | <code>grunt.task</code> | The current Grunt task object containing file info. |
| options | <code>object</code> | An object containing Node, NYC, and Mocha CLI options. |

