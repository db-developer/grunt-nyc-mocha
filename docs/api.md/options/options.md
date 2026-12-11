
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
    * [.getTaskOptions(task)](#module_grunt-nyc-mocha/options/options.getTaskOptions) ⇒ <code>Object</code>


<br><a name="module_grunt-nyc-mocha/options/options.getOptions"></a>

### grunt-nyc-mocha/options/options.getOptions() ⇒ <code>Object</code>
> Defines and returns the set of options that is passed to task 'nyc_mocha'.
>  TODO: This function was put to this file, because it neither belongs to nyc
>        nor to mocha options. Maybe it should be moved to a separate file?

**Returns**: <code>Object</code> - nyc_mocha default options  
**Coding**: AI: review this and, if really useful, move it to another file.  

<br><a name="module_grunt-nyc-mocha/options/options.getTaskOptions"></a>

### grunt-nyc-mocha/options/options.getTaskOptions(task) ⇒ <code>Object</code>
> Returns grunt task specific options for 'nyc_mocha'.

**Returns**: <code>Object</code> - 'nyc_mocha' options for grunt task  

| Param | Type |
| --- | --- |
| task | <code>grunt.task</code> | 


<!-- markdownlint-disable-file -->
