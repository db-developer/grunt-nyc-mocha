# Design decisions

[\[BOTTOM\]](#feedback) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

## One developer, many projects

This project is developed and maintained by one developer, together
with a number of other projects. Many conventions and best practices
assume a team: a second person who reviews, a division of roles,
process steps that coordinate several people.

One person can keep many projects maintainable only if they all work
the same way. Where a common practice only coordinates people, or costs
a single maintainer more than it brings, the projects deviate from it on
purpose, and they all deviate in the same way.

- The decisions below apply to all projects. This file comes from a
  shared template and is the same in every project, except for the
  section
  [Addendum: decisions of this project](#addendum-decisions-of-this-project).

## Decisions for all projects

### This file is not part of the published package

**Context:** These decisions explain the project to reviewers of the
repository. Users of the package do not benefit from the explanations.

**Decision:** `docs/design-decisions.md` is not part of the published
package (e.g. not listed in `files` in `package.json`).

**Consequences:** This file resides in the repository only.

### The CHANGELOG section [Unreleased] is a template

**Context:** `CHANGELOG.md` follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). There,
upcoming changes are collected in the section `[Unreleased]`, which is
renamed to the new version on release.

**Decision:** `[Unreleased]` is never filled. It always holds one
placeholder entry for each of the categories Added, Changed, Deprecated,
Removed, Fixed and Security. As soon as work on the next version starts,
a section `## [<next version>] - \<date\>` is created directly below it,
and every change is recorded there. On release, `\<date\>` becomes the
release date and subsections without real entries are dropped.

**Reason:** The block at the top is a template for quick manual copy and
paste: copy it, set the next version, fill in the entries. The version
in progress is visible in its heading at all times, and the version of
the next release is chosen from its entries.

**Consequences:** Reviewers always see `[Unreleased]` with placeholders
only; this is intended.

### No pull request template

**Context:** GitHub offers a pull request template
(`.github/pull_request_template.md`) that asks every pull request for the
same checkpoints, e.g. the SemVer level, a CHANGELOG entry and updated
documentation.

**Decision:** The projects have no pull request template (see
[One developer, many projects](#one-developer-many-projects)).

**Reason:** One developer opens, reviews and merges every pull request;
the checks are part of that work and need no form.

**Consequences:** A pull request from someone else gets these checks in
the review.

### Grunt packages: the build bundles the entry module

**Context:** A Grunt plugin could be published from its sources as they
are. Bundling the entry module with Rollup looks like more build effort
than such a package needs.

**Decision:** All Grunt packages are built and packed by the same
process, which bundles the entry module. A package deviates from it only
for a reason.

**Reason:** One process for all packages is easier to maintain than a
simpler process per package. The process and its steps:
[docs/grunt.md](grunt.md#the-build-bundles-the-entry-module-with-rollup).

### Grunt packages: tests fail on outdated dependencies

**Context:** The Grunt task `test` starts with `check_outdated`. It fails
as soon as one dependency is behind its latest version, before any test
runs, also without a change to the code.

**Decision:** `check_outdated` is a gate of the test run, and therefore
of CI and of the release workflow.

**Reason:** A test run fails for every reason that makes a release
questionable, outdated tools and libraries included. Details and how to
resolve it:
[docs/grunt.md](grunt.md#tests-fail-on-outdated-dependencies).

### Grunt packages: functions of a module call each other through `module.exports`

**Context:** Inside a module in `src/lib/`, a function calls another
function of the same module as `module.exports.<name>(...)`, not by its
local name.

**Decision:** Every function of a module in `src/lib/` is exported, and
functions of the same module call each other through `module.exports`.
The only exception are names that start with `_` (e.g. `_init_STRINGS`
and `_STRINGS`): such a function or constant is module-private. It is
never exported, and only its own module uses it, by its local name.

**Reason:** A test can replace a single function and check the caller in
isolation, without a file system or a child process behind it. A
replacement that throws reaches the error branches of the caller, so
100 % coverage needs no `istanbul ignore`. The prefix `_` shows at a
glance what is never exported; it is meant for parts that no test needs
to replace, such as the initializer of a string table.

**Consequences:** Functions that only serve their own module are exported
as well. They are not reachable from outside the package: the bundled
entry module exports only what the package offers. A helper function that
other functions or modules use, or that a test checks on its own, gets no
`_`; it is exported, e.g. from `src/lib/utils.js`. A test that replaces a
function on the module it got from `require` restores the original
afterwards, or the replacement leaks into later tests. A project that has
proxyquire may load its own copy of the module instead. A function that
another module copied at load time is not affected by a replacement.

### Grunt packages: tests rule out `undefined` and `null` explicitly

**Context:** Tests check the exports of a module and the values it
returns with a chain of assertions, e.g.
`expect( x ).not.to.be( undefined )`, `expect( x ).not.to.be( null )`,
`expect( x ).to.be.a( "function" )`. The type check alone fails for
`undefined` and `null` as well, so the first two look redundant.

**Decision:** Where a test checks the contract of a module (an export,
the type of a returned value), it rules out `undefined` and `null` in
assertions of their own before it checks the type.

**Reason:** The test states which values the contract excludes, not only
which type it expects. A missing or nulled export reads as a broken
contract at first sight, and the exclusions still hold if the type check
is changed later.

**Consequences:** The assertions overlap on purpose. They are not merged
into the type check.

### Grunt packages: asynchronous tests use explicit Promise chains

**Decision:** Tests of asynchronous functions use Promise chains with
mocha's `done` callback, not `async`/`await`, in all projects (see
[One developer, many projects](#one-developer-many-projects)).

**Reason:** The maintainer reads them more easily: each outcome has a
visible branch, and an expected rejection fails on the success branch
with `Should be rejected!` instead of passing by accident.

**Consequences:** Every chain ends with
`.catch(( error ) => { done( error ); })`, otherwise a failed assertion
shows up as a timeout. Hooks may use `async`.

### Grunt packages: no helper where the natural flow decides

**Context:** A Grunt plugin passes its options on to a library, e.g.
Rollup, npm or check-outdated. A Grunt configuration is data, and none of
these libraries can take a function.

**Decision:** The plugins have no helpers that check, convert or reject a
value that the normal flow already decides (see
[One developer, many projects](#one-developer-many-projects)). How a
plugin copies its options, and what then happens to a function or to an
option it does not know, differs between the plugins; each describes it in
its [addendum](#addendum-decisions-of-this-project).

**Reason:** Less code means less to test. Every helper needs its own
tests for every kind of value, and a second check of the same thing can
disagree with the first.

**Consequences:** The behavior follows Node.js: a message of Node.js does
not name the option, and if Node.js changes its behavior, the plugins
change with it. Values that only the documentation defines (a required
option, `true` or `false` for a switch) are still checked, because no flow
decides them.

### Grunt packages: a plugin does not run itself in its own build

**Context:** The grunt plugins use each other in their builds, e.g.
`jsdoc2md` for `docs`, `nyc_mocha` for `test`, `jsonfile` for `build`,
`call_npm` for `dist` and `check_outdated` for `test`.

**Decision:** A plugin is not a devDependency of itself and does not run
itself as a Grunt task in its own repository. Where the other plugins
use it, its repository takes another route: its own tests, a shell call
or a task in `Gruntfile.js`.

**Reason:** A plugin that builds itself with a published version of
itself depends on its own previous release; a broken release could no
longer build its fix.

**Consequences:** The task chains of these plugins differ from those of
the others at that point. In grunt-jsdoc2md, `grunt docs` only runs
ESLint; the API documentation is written by the tests.

### The repository contains `.obsidian/`

**Context:** The repository contains the folder `.obsidian/`, with the
vault configuration and the code of its community plugins. It is not
needed to build or to use the package.

**Decision:** The folder stays in the repository. It is not part of the
npm package.

**Reason:** The repository is an Obsidian vault, the common interface
for people and coding agents (see
[docs/obsidian.md](obsidian.md#why-obsidian)). `.obsidian/` makes it
work the same for all contributors.

### Complete doc comments come at the cost of long modules

**Context:** Every module, function and constant has a doc comment
(JSDoc or TSDoc), internal ones included. The comments may take more
lines than the code.

**Decision:** The doc comments stay complete: parameters, return values,
errors, edge cases and the issue behind a behavior.

**Reason:** There is no second developer to ask. Whoever maintains the
code, the developer months later or a coding agent in a new session,
has only what the code says. The API documentation is generated from
the same comments.

**Consequences:** Line counts may overstate the size of the code.
Modules are not split because of long comments.

### "Public" has two meanings

**Context:** The projects are open source. Statements such as "not
part of the public interface" or "available for 3rd party access" can
read as if parts of the package were hidden, or as if they contradicted
each other.

**Decision:** "Public" is used in two meanings:

- **Published:** everything in the package is public. Every change to a
  file of the package that affects its users is recorded in
  `CHANGELOG.md`, whether or not the file offers a public interface.
- **Public interface:** the interfaces that developers are recommended
  to use. A source file that offers a public interface says so in its
  header. A file whose interfaces are not public may say so. A file
  without such a statement does not offer a public interface.

**Reason:** Any interface may change, as long as the change is
documented. The statement tells developers which interfaces are meant
for them; it is needed only in the few files that offer them, not in
every internal module.

**Consequences:** A header without a statement is no defect. Using an
interface that is not public works, but it is not recommended.

### The code formatting is the author's own

**Context:** The code is not formatted like the output of common
formatters. Among other things, imports, declarations and constants are
aligned like tables, conditions have more parentheses than the language
needs, and comments of several lines are always blocks.

**Decision:** This formatting is the personal choice of the author and
intended.

**Reason:** The author maintains all projects alone and reads code
faster in this form.

**Consequences:** The formatting is no defect and no subject of reviews.
Formatters such as Prettier are not used, because they would remove the
alignment. A changed name can move the lines around it, so diffs may be
larger than the change itself; this is accepted.

## Addendum: decisions of this project

<!-- addendum begin -->

### The options are copied with `structuredClone`

**Context:** Tasks can run in parallel, and they share one configuration.
The Grunt plugins of db-developer protect the options of a task with a copy,
but not all in the same way.

**Decision:** The task copies its options with `structuredClone` before it
checks them. A function in these options may and should make the task fail.

**Reason:** The task works on a complete copy that tasks running in parallel
cannot change. Earlier versions used `Object.assign`, which leaves nested
objects shared; a code review led to `structuredClone`. Support for
functions was never intended: a JSON configuration file cannot hold a
function, and a function cannot be passed on as a command line parameter.

**Consequences:** `structuredClone` throws a `DataCloneError` for a
function, also under a key the task does not know, and the task fails before
it does any work. Other values under such a key are ignored with a warning
(see
[Unknown options are ignored with a warning](#unknown-options-are-ignored-with-a-warning)).

### `false` counts as "not set" for options that are not a switch

**Context:** The Grunt plugins share their rules for option values:
`undefined` and `null` count as "not set", and `false` is a value. An
option that is not a switch rejects it, unless its documentation gives
`false` a meaning. The documentation of this plugin before
version 3.0.0 said that `false` leaves an option unset, and its example set
`false` for almost every option.

**Decision:** In this plugin, `false` counts as "not set" for every option
that is not a switch, for example a path, a list or a number. For a switch
(an option with the valid values `true` and `false`), `false` is a value of
its own (see [option values](options.md#option-values)).

**Reason:** Configurations that follow the old documentation or its example
keep working with 3.0.0.

**Consequences:** `false` never makes the task fail. The deviation from the
shared rules is intended.

### Unknown options are ignored with a warning

**Context:** The Grunt plugins share their rules for option values: an
option the task does not know is ignored without a message. In this plugin,
a typing error such as `nyc.include` instead of `nyc.includes` then drops a
filter or a threshold, and the run still succeeds. nyc and mocha cannot
report it, because the task does not pass the option on.

**Decision:** This plugin ignores unknown options as well, but logs a
warning that names them (see [option values](options.md#option-values)).
This stays a warning; the task does not fail.

**Reason:** The names of the options are those of this plugin, not of nyc or
mocha, so only the task can notice the error. A warning shows it without
breaking a configuration that works.

**Consequences:** The deviation from the shared rules is intended. The
entries of `node.opts`, `nyc.opts` and `mocha.opts` are not checked: they are
passed on unchanged, and Node.js, nyc and mocha decide about them.

### The CI skips the tests if a change cannot affect them

**Context:** `master` requires the check `test (24.x)` for every pull
request. A full run installs all dependencies, tests and builds, also for a
typo in `docs/`, and it runs again after the merge.

**Decision:** The job always runs, and its first step decides whether the
tests are needed. It skips them only if every changed file is Markdown that
no test reads (`docs/**/*.md` except `docs/options.md`, and `*.md` in the
root folder except `README.md`), or if nothing but the version changed in
`package.json` and `package-lock.json`. In every other case, and in doubt,
all tests run.

**Reason:** Such a change cannot make a test fail, so a full run proves
nothing new. A filter by path in the trigger of the workflow is no
alternative: the workflow would not start, and the pull request would wait
for the required check forever.

**Consequences:** A successful run can end after a few seconds; its log says
`skip the tests: true`. `README.md` and `docs/options.md` always lead to a
full run. `src/test/package/90.01.package.spec.js` reads the JavaScript
examples of the README and the complete example of `docs/options.md`, and
runs them. `src/test/lib/00.04.readme.spec.js` checks that no code block of
the README is left out.
`src/test/lib/22.06.options.options.getUnknownOptions.spec.js` checks that
the task knows every option in `docs/options.md`. A new test that reads
another Markdown file needs an exception for this file in the step. An
outdated dependency is noticed only by the next full run. The release
workflow always runs all tests before it publishes.

<!-- addendum end -->

## Feedback

Do you feel this page is missing essential information? Found a typo?
Please file an issue in the repository of this project.

[\[TOP\]](#design-decisions) • [\[AI\]](../AI.md) • [\[API\]](api.index.md) • [\[CHANGELOG\]](../CHANGELOG.md) • [\[LICENSE\]](../LICENSE) • [\[README\]](../README.md)

<!-- template version: 2026-12-30 18:35 -->
