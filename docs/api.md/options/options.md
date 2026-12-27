
<br><a name="module_grunt-nyc-mocha/options/options"></a>

## grunt-nyc-mocha/options/options
> lib/options/options.js: grunt-nyc-mocha/options/options
> 
>  Internal implementation of the options handling logic 
>  for grunt-nyc-mocha.
> 
>  ⚠ This module is NOT part of the public API surface.
>  It may change at any time without semver guarantees.
> 
>  External consumers MUST use `grunt-nyc-mocha/options` instead.


* [grunt-nyc-mocha/options/options](#module_grunt-nyc-mocha/options/options)
    * [.getOptions()](#module_grunt-nyc-mocha/options/options.getOptions) ⇒ <code>Object</code>
    * [.getTaskOptions(task, [grunt])](#module_grunt-nyc-mocha/options/options.getTaskOptions) ⇒ <code>Object</code>


<br><a name="module_grunt-nyc-mocha/options/options.getOptions"></a>

### grunt-nyc-mocha/options/options.getOptions() ⇒ <code>Object</code>
> Defines and returns the set of options that is passed to task 'nyc_mocha'.
>  TODO: This function was put to this file, because it neither belongs to nyc
>        nor to mocha options. Maybe it should be moved to a separate file?

**Returns**: <code>Object</code> - nyc_mocha default options  
**Coding**: AI: review this and, if really useful, move it to another file.  

<br><a name="module_grunt-nyc-mocha/options/options.getTaskOptions"></a>

### grunt-nyc-mocha/options/options.getTaskOptions(task, [grunt]) ⇒ <code>Object</code>
> Returns the effective options of the current target of 'nyc_mocha':
>  the defaults, overridden by the valid values of the task.
> 
>  - The options are copied with `structuredClone` first, so neither the
>    configuration of the task nor the defaults are changed. A function
>    anywhere in the options makes the copy fail.
>  - Not set, `undefined` and `null` apply the default. `false` does so too,
>    except for an option that is switched on and off (`true`, `false`).
>  - Unknown keys are dropped.
>  - The deprecated option `node.options` is returned as `node.opts`, unless
>    that is set as well (#93).

**Returns**: <code>Object</code> - 'nyc_mocha' options for grunt task  
**Throws**:

- <code>TypeError</code> If an option has an invalid value, with the message
                         `Invalid value for option '<path>': expected <valid values>, got <value>`,
                         or if `task.options()` returns no plain object
- <code>DOMException</code> `DataCloneError`, if the options hold a function


| Param | Type | Description |
| --- | --- | --- |
| task | <code>grunt.task</code> |  |
| [grunt] | <code>grunt</code> | Logs that `node.options` is deprecated;                                  without it, nothing is logged |


<!-- markdownlint-disable-file -->
