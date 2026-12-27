
<br><a name="module_grunt-nyc-mocha/options/strings"></a>

## grunt-nyc-mocha/options/strings
> lib/options/strings.js: grunt-nyc-mocha/options/strings
> 
>  Internal implementation of constants used by the option
>  handling logic for grunt-nyc-mocha.
> 
>  ⚠ This module is NOT part of the public API surface.
>  It may change at any time without semver guarantees.
> 
>  External consumers MUST use `grunt-nyc-mocha/options` instead.


* [grunt-nyc-mocha/options/strings](#module_grunt-nyc-mocha/options/strings)
    * [.ERROR_MSG_MISSING_GRUNT](#module_grunt-nyc-mocha/options/strings.ERROR_MSG_MISSING_GRUNT) : <code>string</code>
    * [.ERROR_MSG_MISSING_OPTIONS](#module_grunt-nyc-mocha/options/strings.ERROR_MSG_MISSING_OPTIONS) : <code>string</code>
    * [.ERROR_MSG_MISSING_TASK_I](#module_grunt-nyc-mocha/options/strings.ERROR_MSG_MISSING_TASK_I) : <code>string</code>
    * [.ERROR_MSG_MISSING_TASK_II](#module_grunt-nyc-mocha/options/strings.ERROR_MSG_MISSING_TASK_II) : <code>string</code>
    * [.OPTIONS_ALL](#module_grunt-nyc-mocha/options/strings.OPTIONS_ALL) : <code>string</code>
    * [.OPTIONS_BAILOUT](#module_grunt-nyc-mocha/options/strings.OPTIONS_BAILOUT) : <code>string</code>
    * [.OPTIONS_NO_BAILOUT](#module_grunt-nyc-mocha/options/strings.OPTIONS_NO_BAILOUT) : <code>string</code>
    * [.OPTIONS_BRANCHES](#module_grunt-nyc-mocha/options/strings.OPTIONS_BRANCHES) : <code>string</code>
    * [.OPTIONS_CHECK_COVERAGE](#module_grunt-nyc-mocha/options/strings.OPTIONS_CHECK_COVERAGE) : <code>string</code>
    * [.OPTIONS_CLEAN](#module_grunt-nyc-mocha/options/strings.OPTIONS_CLEAN) : <code>string</code>
    * [.OPTIONS_COLOR](#module_grunt-nyc-mocha/options/strings.OPTIONS_COLOR) : <code>string</code>
    * [.OPTIONS_CWD](#module_grunt-nyc-mocha/options/strings.OPTIONS_CWD) : <code>string</code>
    * [.OPTIONS_EXCLUDE](#module_grunt-nyc-mocha/options/strings.OPTIONS_EXCLUDE) : <code>string</code>
    * [.OPTIONS_EXIT](#module_grunt-nyc-mocha/options/strings.OPTIONS_EXIT) : <code>string</code>
    * [.OPTIONS_EXTENSION](#module_grunt-nyc-mocha/options/strings.OPTIONS_EXTENSION) : <code>string</code>
    * [.OPTIONS_FUNCTIONS](#module_grunt-nyc-mocha/options/strings.OPTIONS_FUNCTIONS) : <code>string</code>
    * [.OPTIONS_INCLUDE](#module_grunt-nyc-mocha/options/strings.OPTIONS_INCLUDE) : <code>string</code>
    * [.OPTIONS_LINES](#module_grunt-nyc-mocha/options/strings.OPTIONS_LINES) : <code>string</code>
    * [.OPTIONS_MOCHA_OPTS](#module_grunt-nyc-mocha/options/strings.OPTIONS_MOCHA_OPTS) : <code>string</code>
    * [.OPTIONS_NODE_OPTS](#module_grunt-nyc-mocha/options/strings.OPTIONS_NODE_OPTS) : <code>string</code>
    * [.OPTIONS_NYC_COVERAGE_REPORTER](#module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_COVERAGE_REPORTER) : <code>string</code>
    * [.OPTIONS_NYC_EXCLUDES](#module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_EXCLUDES) : <code>string</code>
    * [.OPTIONS_NYC_EXTENSIONS](#module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_EXTENSIONS) : <code>string</code>
    * [.OPTIONS_NYC_INCLUDES](#module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_INCLUDES) : <code>string</code>
    * [.OPTIONS_NYC_OPTS](#module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_OPTS) : <code>string</code>
    * [.OPTIONS_NYC_REQUIRES](#module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_REQUIRES) : <code>string</code>
    * [.OPTIONS_PER_FILE](#module_grunt-nyc-mocha/options/strings.OPTIONS_PER_FILE) : <code>string</code>
    * [.OPTIONS_PRODUCE_SOURCEMAP](#module_grunt-nyc-mocha/options/strings.OPTIONS_PRODUCE_SOURCEMAP) : <code>string</code>
    * [.OPTIONS_SOURCEMAP](#module_grunt-nyc-mocha/options/strings.OPTIONS_SOURCEMAP) : <code>string</code>
    * [.OPTIONS_STATEMENTS](#module_grunt-nyc-mocha/options/strings.OPTIONS_STATEMENTS) : <code>string</code>
    * [.OPTIONS_RECURSIVE](#module_grunt-nyc-mocha/options/strings.OPTIONS_RECURSIVE) : <code>string</code>
    * [.OPTIONS_REPORT_DIR](#module_grunt-nyc-mocha/options/strings.OPTIONS_REPORT_DIR) : <code>string</code>
    * [.OPTIONS_REPORTER](#module_grunt-nyc-mocha/options/strings.OPTIONS_REPORTER) : <code>string</code>
    * [.OPTIONS_REQUIRE](#module_grunt-nyc-mocha/options/strings.OPTIONS_REQUIRE) : <code>string</code>
    * [.OPTIONS_TEMP_DIR](#module_grunt-nyc-mocha/options/strings.OPTIONS_TEMP_DIR) : <code>string</code>
    * [.OPTIONS_TIMEOUT](#module_grunt-nyc-mocha/options/strings.OPTIONS_TIMEOUT) : <code>string</code>
    * [.OPTIONS_UI](#module_grunt-nyc-mocha/options/strings.OPTIONS_UI) : <code>string</code>
    * [.PROPERTY_COVERAGE](#module_grunt-nyc-mocha/options/strings.PROPERTY_COVERAGE) : <code>string</code>
    * [.REPORT_FORMAT_HTML](#module_grunt-nyc-mocha/options/strings.REPORT_FORMAT_HTML) : <code>string</code>
    * [.REPORT_FORMAT_LCOV](#module_grunt-nyc-mocha/options/strings.REPORT_FORMAT_LCOV) : <code>string</code>
    * [.REPORT_FORMAT_TEXT](#module_grunt-nyc-mocha/options/strings.REPORT_FORMAT_TEXT) : <code>string</code>
    * [.FALSE](#module_grunt-nyc-mocha/options/strings.FALSE) : <code>string</code>
    * [.TRUE](#module_grunt-nyc-mocha/options/strings.TRUE) : <code>string</code>


<br><a name="module_grunt-nyc-mocha/options/strings.ERROR_MSG_MISSING_GRUNT"></a>

### grunt-nyc-mocha/options/strings.ERROR\_MSG\_MISSING\_GRUNT : <code>string</code>
**Default**: <code>&quot;Function &#x27;toArgsImpl&#x27;: missing parameter &#x27;grunt&#x27;.&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.ERROR_MSG_MISSING_OPTIONS"></a>

### grunt-nyc-mocha/options/strings.ERROR\_MSG\_MISSING\_OPTIONS : <code>string</code>
**Default**: <code>&quot;Function &#x27;toArgsImpl&#x27;: missing parameter &#x27;options&#x27;.&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.ERROR_MSG_MISSING_TASK_I"></a>

### grunt-nyc-mocha/options/strings.ERROR\_MSG\_MISSING\_TASK\_I : <code>string</code>
**Default**: <code>&quot;Function &#x27;toArgs&#x27;: missing parameter &#x27;task&#x27;.&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.ERROR_MSG_MISSING_TASK_II"></a>

### grunt-nyc-mocha/options/strings.ERROR\_MSG\_MISSING\_TASK\_II : <code>string</code>
**Default**: <code>&quot;Function &#x27;toArgsImpl&#x27;: missing parameter &#x27;task&#x27;.&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_ALL"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_ALL : <code>string</code>
**Default**: <code>&quot;--all&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_BAILOUT"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_BAILOUT : <code>string</code>
**Default**: <code>&quot;--bail&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_NO_BAILOUT"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_NO\_BAILOUT : <code>string</code>
**Default**: <code>&quot;--no-bail&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_BRANCHES"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_BRANCHES : <code>string</code>
**Default**: <code>&quot;--branches&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_CHECK_COVERAGE"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_CHECK\_COVERAGE : <code>string</code>
**Default**: <code>&quot;--check-coverage&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_CLEAN"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_CLEAN : <code>string</code>
**Default**: <code>&quot;--clean&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_COLOR"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_COLOR : <code>string</code>
**Default**: <code>&quot;--color&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_CWD"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_CWD : <code>string</code>
**Default**: <code>&quot;--cwd&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_EXCLUDE"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_EXCLUDE : <code>string</code>
**Default**: <code>&quot;--exclude&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_EXIT"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_EXIT : <code>string</code>
**Default**: <code>&quot;--exit&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_EXTENSION"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_EXTENSION : <code>string</code>
**Default**: <code>&quot;--extension&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_FUNCTIONS"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_FUNCTIONS : <code>string</code>
**Default**: <code>&quot;--functions&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_INCLUDE"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_INCLUDE : <code>string</code>
**Default**: <code>&quot;--include&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_LINES"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_LINES : <code>string</code>
**Default**: <code>&quot;--lines&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_MOCHA_OPTS"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_MOCHA\_OPTS : <code>string</code>
**Default**: <code>&quot;options.mocha.opts&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_NODE_OPTS"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_NODE\_OPTS : <code>string</code>
**Default**: <code>&quot;options.node.opts&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_COVERAGE_REPORTER"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_NYC\_COVERAGE\_REPORTER : <code>string</code>
**Default**: <code>&quot;options.nyc.coverage.reporter&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_EXCLUDES"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_NYC\_EXCLUDES : <code>string</code>
**Default**: <code>&quot;options.nyc.excludes&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_EXTENSIONS"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_NYC\_EXTENSIONS : <code>string</code>
**Default**: <code>&quot;options.nyc.extensions&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_INCLUDES"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_NYC\_INCLUDES : <code>string</code>
**Default**: <code>&quot;options.nyc.includes&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_OPTS"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_NYC\_OPTS : <code>string</code>
**Default**: <code>&quot;options.nyc.opts&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_NYC_REQUIRES"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_NYC\_REQUIRES : <code>string</code>
**Default**: <code>&quot;options.nyc.requires&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_PER_FILE"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_PER\_FILE : <code>string</code>
**Default**: <code>&quot;--per-file&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_PRODUCE_SOURCEMAP"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_PRODUCE\_SOURCEMAP : <code>string</code>
**Default**: <code>&quot;--produce-source-map&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_SOURCEMAP"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_SOURCEMAP : <code>string</code>
**Default**: <code>&quot;--source-map&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_STATEMENTS"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_STATEMENTS : <code>string</code>
**Default**: <code>&quot;--statements&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_RECURSIVE"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_RECURSIVE : <code>string</code>
**Default**: <code>&quot;--recursive&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_REPORT_DIR"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_REPORT\_DIR : <code>string</code>
**Default**: <code>&quot;--report-dir&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_REPORTER"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_REPORTER : <code>string</code>
**Default**: <code>&quot;--reporter&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_REQUIRE"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_REQUIRE : <code>string</code>
**Default**: <code>&quot;--require&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_TEMP_DIR"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_TEMP\_DIR : <code>string</code>
**Default**: <code>&quot;--temp-dir&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_TIMEOUT"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_TIMEOUT : <code>string</code>
**Default**: <code>&quot;--timeout&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.OPTIONS_UI"></a>

### grunt-nyc-mocha/options/strings.OPTIONS\_UI : <code>string</code>
**Default**: <code>&quot;--ui&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.PROPERTY_COVERAGE"></a>

### grunt-nyc-mocha/options/strings.PROPERTY\_COVERAGE : <code>string</code>
**Default**: <code>&quot;coverage&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.REPORT_FORMAT_HTML"></a>

### grunt-nyc-mocha/options/strings.REPORT\_FORMAT\_HTML : <code>string</code>
**Default**: <code>&quot;html&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.REPORT_FORMAT_LCOV"></a>

### grunt-nyc-mocha/options/strings.REPORT\_FORMAT\_LCOV : <code>string</code>
**Default**: <code>&quot;lcov&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.REPORT_FORMAT_TEXT"></a>

### grunt-nyc-mocha/options/strings.REPORT\_FORMAT\_TEXT : <code>string</code>
**Default**: <code>&quot;text&quot;</code>  

<br><a name="module_grunt-nyc-mocha/options/strings.FALSE"></a>

### grunt-nyc-mocha/options/strings.FALSE : <code>string</code>

<br><a name="module_grunt-nyc-mocha/options/strings.TRUE"></a>

### grunt-nyc-mocha/options/strings.TRUE : <code>string</code>

<!-- markdownlint-disable-file -->
