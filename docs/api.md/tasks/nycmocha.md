
<br><a name="module_grunt-nyc-mocha/tasks/nycmocha"></a>

## grunt-nyc-mocha/tasks/nycmocha
> lib/tasks/nycmocha.js: grunt-nyc-mocha
> 
>  Internal implementation for running the grunt-nyc-mocha
>  plugin task.
> 
>  ⚠ This module is NOT part of the public API surface.
>  It may change at any time without semver guarantees.
> 
>  External consumers MUST use `grunt-nyc-mocha/tasks` instead.


* [grunt-nyc-mocha/tasks/nycmocha](#module_grunt-nyc-mocha/tasks/nycmocha)
    * [.getMissingMessage(propertyname)](#module_grunt-nyc-mocha/tasks/nycmocha.getMissingMessage) ⇒ <code>string</code>
    * [.execute(grunt, task, obj)](#module_grunt-nyc-mocha/tasks/nycmocha.execute)
    * [.spawn(grunt, task, obj, cmd, args, [opts])](#module_grunt-nyc-mocha/tasks/nycmocha.spawn) ⇒ <code>Promise.&lt;Object&gt;</code>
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


<br><a name="module_grunt-nyc-mocha/tasks/nycmocha.runTask"></a>

### grunt-nyc-mocha/tasks/nycmocha.runTask() ⇒ <code>Promise</code>
> Run the nyc mocha task.

**Returns**: <code>Promise</code> - ... required by callee to terminate async call (on "then")  

<!-- markdownlint-disable-file -->
