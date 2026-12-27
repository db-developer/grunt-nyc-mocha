
<br><a name="module_grunt-nyc-mocha/options"></a>

## grunt-nyc-mocha/options
> src/lib/options/index.js: grunt-nyc-mocha
> 
>  Interface of the options modules: turns the options of a target into the
>  arguments for node, nyc and mocha.
>  It is not part of the public interface and may change without notice.


<br><a name="module_grunt-nyc-mocha/options.toArgs"></a>

### grunt-nyc-mocha/options.toArgs(grunt, task) ⇒ <code>Object</code>
> Convert grunt task specific options for 'nyc_mocha' to an array of
>  arguments, which will be used for calling nyc and mocha.

**Returns**: <code>Object</code> - The arguments and the options of the run  
**Throws**:

- <code>Error</code> If `grunt` or `task` is missing


| Param | Type |
| --- | --- |
| grunt | <code>grunt</code> | 
| task | <code>grunt.task</code> | 


<!-- markdownlint-disable-file -->
