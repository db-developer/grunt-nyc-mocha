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
- Tests live in `src/test/lib/`. `src/test/templates/` does not exist yet;
  create it for the first test input file.
- `.config/grunt/nyc_mocha.js` is a test configuration: the test helper
  `src/test/lib/00.00.constants.js` registers its own `nyc_mocha` task and
  runs it with this configuration to get a real Grunt task object. Do not
  change it.
- Rollup bundles `src/lib/index.js` into `build/lib/index.js` (CommonJS,
  minified, inline source map; `fs` and `path`, also with the `node:`
  prefix, stay external: a new Node.js built-in in `src/lib/` needs an entry
  under `external` in `.config/grunt/rollup.js`).
- `src/tasks/*.js` and `src/scripts/*.js` are copied into `build/tasks/` and
  `build/scripts/`, together with the root Markdown files, `LICENSE`,
  `docs/` and a `build/package.json` without `devDependencies` and
  `scripts`; it keeps `peerDependencies`. `files` in `package.json` decides
  what `npm pack` takes from `build/`.
- Instead of the base rule: the package still contains `docs/` (see `files`
  in `package.json`).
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
  then mocha on `src/test/lib/**/*.spec.js` (`shell:test`).
- Instead of the base rule: `npx grunt test` does not measure the coverage
  yet. `npx grunt coverage` (`shell:coverage`) runs the same tests with nyc
  and the thresholds of 100 %, for all files together, and writes the
  reports to `dist/coverage/`. It runs neither `check_outdated` nor ESLint.
  A task is done, and may be committed, only when both pass.
- Both runs start mocha and nyc through grunt-shell, because the plugin does
  not test itself with its own task.
- `npx grunt build`: ESLint, cleans `build/`, `mkdir`, copies, writes
  `build/package.json`, Rollup.
- `npx grunt docs`: ESLint, `clean:docs` removes `docs/api.md/` and
  `docs/api.index.md`, then jsdoc2md writes both again from `src/lib/`.
- `npx grunt dist`: removes `dist/*.tgz`, then `call_npm:pack` runs
  `npm pack ./build --pack-destination ./dist`. Run `build` first: it
  creates `dist/`, which `npm pack` does not create.

## Testing Guidelines

- The tests replace `grunt.util.spawn` and the run of the task with stubs, so
  they never start nyc or mocha for real. A passing test run does not show
  that the built command line works.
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
- Do not modify `.gitlab/` unless I explicitly ask.
