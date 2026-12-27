
<br><a name="module_grunt-nyc-mocha/tasks/nycmocha"></a>

## grunt-nyc-mocha/tasks/nycmocha
> src/lib/tasks/nycmocha.js: grunt-nyc-mocha
> 
>  Runs the task `nyc_mocha`: starts node with nyc and mocha.
>  It is not part of the public interface and may change without notice.


* [grunt-nyc-mocha/tasks/nycmocha](#module_grunt-nyc-mocha/tasks/nycmocha)
    * [.getMissingMessage(propertyname)](#module_grunt-nyc-mocha/tasks/nycmocha.getMissingMessage) ⇒ <code>string</code>
    * [.execute(grunt, task, obj)](#module_grunt-nyc-mocha/tasks/nycmocha.execute)
    * [.spawn(grunt, task, obj, cmd, args, [opts])](#module_grunt-nyc-mocha/tasks/nycmocha.spawn) ⇒ <code>Promise.&lt;Object&gt;</code>
    * [.warnUnmeasured(grunt, opts, since)](#module_grunt-nyc-mocha/tasks/nycmocha.warnUnmeasured) ⇒ <code>void</code>
    * [.runTask()](#module_grunt-nyc-mocha/tasks/nycmocha.runTask) ⇒ <code>Promise</code>


<br><a name="module_grunt-nyc-mocha/tasks/nycmocha.getMissingMessage"></a>

### grunt-nyc-mocha/tasks/nycmocha.getMissingMessage(propertyname) ⇒ <code>string</code>
> Returns normalized messages about missing properties.

**Returns**: <code>string</code> - normalized messages about a missing property.  

| Param | Type | Description |
| --- | --- | --- |
| propertyname | <code>string</code> | Name or description of a property |

**Example**  
```js
getMissingMessage( "obj.args" )          // => "execute: Missing property 'obj.args'."
   getMissingMessage( "obj.opts" )          // => "execute: Missing property 'obj.opts'."
   getMissingMessage( "options.cwd" )       // => "execute: Missing property 'options.cwd'."
   getMissingMessage( "options.node.exec" ) // => "execute: Missing property 'options.node.exec'."

 
```

<br><a name="module_grunt-nyc-mocha/tasks/nycmocha.execute"></a>

### grunt-nyc-mocha/tasks/nycmocha.execute(grunt, task, obj)
> Return a promise for executing
>    'node --[node opts] nyc --[nyc opts] mocha --[mocha opts]'


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | the runtime 'instance' of grunt. |
| task | <code>grunt.task</code> | the current task |
| obj | <code>Object</code> | wrapper for options and arguments. |


<br><a name="module_grunt-nyc-mocha/tasks/nycmocha.spawn"></a>

### grunt-nyc-mocha/tasks/nycmocha.spawn(grunt, task, obj, cmd, args, [opts]) ⇒ <code>Promise.&lt;Object&gt;</code>
> Promisification of grunts spawn functionality.

**Returns**: <code>Promise.&lt;Object&gt;</code> - Resolves with `obj`; rejects with an Error if
                                 the process cannot be started or fails. The
                                 message names `cwd` if it does not exist or is
                                 not a directory, and the exit code or the
                                 signal if the run fails (#123)  

| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The Grunt runtime |
| task | <code>grunt.task</code> | The current Grunt task |
| obj | <code>Object</code> | Wrapper for options and arguments; gets the                                  result of Grunt in `result` |
| cmd | <code>string</code> | The executable to run |
| args | <code>Array.&lt;string&gt;</code> | The arguments of the executable |
| [opts] | <code>Object</code> | Options of the process (`cwd`, `env`, `stdio`) |


<br><a name="module_grunt-nyc-mocha/tasks/nycmocha.warnUnmeasured"></a>

### grunt-nyc-mocha/tasks/nycmocha.warnUnmeasured(grunt, opts, since) ⇒ <code>void</code>
> Logs a warning if the coverage is checked but nyc measured no file: it then
>  counts every threshold as met (#155). Call it after a successful run. The
>  result of the task does not change.
> 
>  It logs nothing without `nyc.coverage.check`, in a dry run, if the raw data
>  of nyc cannot be found, and if a parameter is missing.


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The Grunt runtime |
| opts | <code>Object</code> | The options of the run (`cwd`, `dryrun`, `nyc`) |
| since | <code>number</code> | The start of the run, see `Date.now()` |


<br><a name="module_grunt-nyc-mocha/tasks/nycmocha.runTask"></a>

### grunt-nyc-mocha/tasks/nycmocha.runTask() ⇒ <code>Promise</code>
> Run the nyc mocha task. After a successful run it checks whether nyc
>  measured a file, see `warnUnmeasured` (#155).

**Returns**: <code>Promise</code> - ... required by callee to terminate async call (on "then")  

<!-- markdownlint-disable-file -->
