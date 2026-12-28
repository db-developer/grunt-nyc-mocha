
<br><a name="module_grunt-nyc-mocha"></a>

## grunt-nyc-mocha
> src/lib/index.js: grunt-nyc-mocha
> 
>  Entry module of the bundle, loaded by `tasks/tasks.js`: registers the task
>  `nyc_mocha`. It is not part of the public interface and may change without notice.


* [grunt-nyc-mocha](#module_grunt-nyc-mocha)
    * _static_
        * [.createTaskFunction(grunt, [run])](#module_grunt-nyc-mocha.createTaskFunction) ⇒ <code>function</code>
        * [.registerMultiTask(grunt)](#module_grunt-nyc-mocha.registerMultiTask) ⇒ <code>void</code>
    * _inner_
        * [~MSG_GRUNT_EXPECTED](#module_grunt-nyc-mocha..MSG_GRUNT_EXPECTED) : <code>string</code>


<br><a name="module_grunt-nyc-mocha.createTaskFunction"></a>

### grunt-nyc-mocha.createTaskFunction(grunt, [run]) ⇒ <code>function</code>
> Creates the function Grunt calls when the `nyc_mocha` task runs.
> 
>  Grunt ignores a Promise returned by a task function. The created
>  function therefore marks itself as asynchronous with `this.async()`
>  and finishes the task only after `run` has settled: with `done()` if
>  it resolves, with `done( error )` if it rejects. Grunt then reports the
>  message of the error and, with `--stack`, its stack trace (#201). A value
>  that is no Error is wrapped in one, because Grunt would take e.g.
>  `done( undefined )` for a success.

**Returns**: <code>function</code> - The task function; Grunt calls it with the task as `this`.  
**Throws**:

- <code>TypeError</code> If `grunt` is missing.


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The Grunt instance passed to `run`. |
| [run] | <code>function</code> | Runs the task and returns a Promise;                               defaults to `tasks.runTask`. |


<br><a name="module_grunt-nyc-mocha.registerMultiTask"></a>

### grunt-nyc-mocha.registerMultiTask(grunt) ⇒ <code>void</code>
> Registers the `nyc_mocha` Grunt multi task.
> 
>  Attaches a multitask to the provided Grunt instance using the
>  configured task name and description from the constants module.
>  The task function comes from `createTaskFunction`: it delegates to
>  `tasks.runTask` and lets Grunt wait until the run has finished.


| Param | Type | Description |
| --- | --- | --- |
| grunt | <code>grunt</code> | The Grunt instance used to register the multitask. |


<br><a name="module_grunt-nyc-mocha..MSG_GRUNT_EXPECTED"></a>

### grunt-nyc-mocha~MSG\_GRUNT\_EXPECTED : <code>string</code>
> Error message used when the Grunt instance is missing.


<!-- markdownlint-disable-file -->
