# AGENTS.md

This file contains only what is specific to this project. It extends the base
rules for projects in the `AGENTS.md` of the developer's workspace, which
apply to all Grunt projects; topics are matched by the name of their heading.

- **Working for the project owner:** if the base rules are not in your
  context, stop and say so before you change anything.
- **Contributing from outside:** you do not need the base rules. This file and
  [docs/contributing.md](docs/contributing.md) are sufficient.

## Project

`grunt-nyc-mocha` is a Grunt plugin written in CommonJS JavaScript. It
provides the multi-task `nyc_mocha`, which runs tests with mocha and
coverage with nyc. Every target spawns one process,
`node [node options] nyc [nyc options] mocha [mocha options] <test files>`,
through `grunt.util.spawn`. The options are described in
[docs/options.md](docs/options.md); the README section
[versioning](README.md#versioning) defines the public interface.

- It is published to npm as `grunt-nyc-mocha`. Consuming projects load it
  with `grunt.loadNpmTasks()`. The other db-developer grunt plugins run
  their tests with it, so a change of its behavior affects their test runs.
- Sources live in `src/`:
  - `src/tasks/tasks.js`: the Grunt entry point. It delegates to `src/lib/`.
  - `src/lib/`: the internal implementation (task registration, options,
    utilities).
  - `src/scripts/sourcemapsupport.js`: public script that consuming projects
    load into the test process with the option `nyc.requires`. It is not
    bundled.
- Tests live in `src/test/lib/`. The tests of the packed plugin live in
  `src/test/package/`, the files of the empty project they use in
  `src/test/templates/package/` (see `test_package` under "Commands").
- `.config/grunt/nyc_mocha.js` is a test configuration: the test helper
  `src/test/lib/00.00.constants.js` registers its own `nyc_mocha` task and
  runs it with this configuration to get a real Grunt task object. Do not
  change it.
- Rollup bundles `src/lib/index.js` into `build/lib/index.js` (CommonJS,
  not minified, no source map; `node:fs`, `node:path` and `node:util` stay external: a
  new Node.js built-in in `src/lib/` needs an entry under `external` in
  `.config/rollup/rollup.config.cjs`). The task `call_rollup` of
  `grunt-call-rollup` runs it with this file; the input and output file come
  from `.config/grunt/call_rollup.js`.
- `src/tasks/*.js` and `src/scripts/*.js` are copied into `build/tasks/` and
  `build/scripts/`; `AI.md`, `CHANGELOG.md`, `LICENSE` and `README.md` are
  copied into `build/`, which also gets a `build/package.json` without
  `devDependencies` and `scripts`; it keeps `peerDependencies`. The copy
  step copies only what `files` in `package.json` lists (a test checks it).
- `source-map-support` is the only runtime dependency; only
  `sourcemapsupport.js` uses it. `mocha` and `nyc` are peer dependencies,
  and also devDependencies.
- The root folder of this repository is an Obsidian vault (see
  [docs/obsidian.md](docs/obsidian.md)). Move and rename its notes through
  Obsidian, so that links stay intact.

## Commands

Node.js 24 or later is required.

- `npx grunt test`: `check_outdated`, ESLint, `clean` (removes `build/`,
  `dist/coverage/`, `src/test/tmp/` and `dist/*.tgz`), `mkdir`, `copy:test`,
  then nyc with mocha on `src/test/lib/**/*.spec.js` (`shell:coverage`); the
  thresholds of 100 % apply to every single file. It is the one test run,
  with lint and coverage.
- The test run starts nyc and mocha through grunt-shell, because the plugin
  does not test itself with its own task.
- `npx grunt build`: ESLint, cleans `build/`, `mkdir`, copies, writes
  `build/package.json`, Rollup.
- `npx grunt docs`: ESLint, `clean:docs` removes `docs/api.md/` and
  `docs/api.index.md`, then jsdoc2md writes both again from `src/lib/`.
- `npx grunt dist`: removes `dist/*.tgz`, then `call_npm:pack` runs
  `npm pack ./build --pack-destination ./dist`. Run `build` first: it
  creates `dist/`, which `npm pack` does not create.
- `npx grunt test_package`: runs `dist`, installs the `.tgz` with the
  current and with the lowest supported `grunt`, `mocha` and `nyc` into
  `src/test/tmp/package/current/` and `.../lowest/`, and runs the tests in
  `src/test/package/` there with mocha (`shell:package`), without coverage.
  Run `build` first. It needs network access. Run it locally only to find
  the cause of a failure in the CI, or if a change concerns Windows in
  particular. The CI runs it before every merge of a change that can affect
  it, and the release workflow always runs it.

## Testing Guidelines

- The tests in `src/test/lib/` replace `grunt.util.spawn` and the run of the
  task with stubs, so they never start nyc or mocha for real. A passing
  `npx grunt test` does not show that the built command line works; the
  tests of `npx grunt test_package` start nyc and mocha for real.
- Tests also use proxyquire (`90.01.index.createTaskFunction.spec.js`). Use
  mocks or stubs (proxyquire) only at system boundaries.

## Knowledge Expansion & Persistent Memory

- The task passes options to the mocha and nyc command lines. When you use
  an option, check that the installed versions support it
  (`node_modules/mocha/`, `node_modules/nyc/`; `https://mochajs.org`,
  `https://github.com/istanbuljs/nyc`).

## Security & Guardrails

The first three rules repeat base rules on purpose: they apply even if the
base rules are missing.

- Never hardcode, print or log secrets (credentials, API keys, tokens,
  `.env` contents).
- Never run destructive commands (recursive or forced deletes, formatting or
  disk commands), `git push --force`, `git reset --hard` or `git clean`.
- Never commit to `main` or `master`.
- Instead of the base rule: ignore vulnerabilities in the runtime dependency
  `source-map-support` as well. Do not report them.
