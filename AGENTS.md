# AGENTS.md

Guidance for AI agents working with code in this repository. `CLAUDE.md` imports this file.

## Project

`n8n-nodes-nudgis` is the n8n community node for **Nudgis**, the UbiCast video platform. It ships one node (`Nudgis`) and one credential (`nudgisApi`), and talks to the Nudgis API v2 (`/api/v2/...`). The node is **declarative**: operations are described with `routing`, there is no `execute` method.

## Setup

`make install` installs the dependencies. Nothing else is needed for lint, build and `make test`.

The end-to-end tests read their secrets from `.env` at the project root (see `.env.dist` for the shape; it holds secrets only). `.env` is never committed. Running the node in n8n additionally needs a Nudgis instance and an API key (see [Workflow](.agents/workflow.md)).

## Common commands

Commands are `make` targets (`Makefile`); `make` alone lists them.

| Task                     | Command            |
| ------------------------ | ------------------ |
| Install dependencies     | `make install`     |
| Lint                     | `make lint`        |
| Fix autofixable lint     | `npm run lint:fix` |
| Build (TypeScript → dist)| `make build`       |
| Unit and request tests   | `make test`        |
| End-to-end tests         | `make test-e2e`    |
| n8n dev server with the node | `make run`     |
| Package archive          | `make pack`        |
| Remove build artifacts   | `make clean`       |

`make run` starts n8n on `http://localhost:5678` with the node linked and hot reload. It sets `npm_config_allow_scripts=sqlite3` because npm 12 blocks install scripts by default and n8n's SQLite driver needs its own to fetch a native binary. If n8n still reports `SQLite package has not been found installed`, the copy of n8n cached under `~/.npm/_npx/` was installed before the script was allowed: remove that cache entry and run again.

## Lint, build and tests

Always verify with **`make lint`**, **`make build`** and **`make test`** before finishing, with the output captured to a log file:

```bash
make lint > /tmp/lint.log 2>&1; grep -E "error|warning|problems" /tmp/lint.log
make build > /tmp/build.log 2>&1; tail -5 /tmp/build.log
make test > /tmp/test.log 2>&1; grep -E "FAIL|Test Files|Tests " /tmp/test.log
```

Fix every error and warning; never disable a rule to get a green run. The lint is n8n's (`n8n-node lint`): besides ESLint it checks node conventions (option order, description wording, icons, `package.json` shape). CI (`.github/workflows/ci.yml`) runs the same three commands. See [Testing](.agents/testing.md) for the test suite.

## Rules

- **Declarative first.** Describe an operation with `routing`; write code only where a declaration cannot express it (file upload, computed values). See [Routing](.agents/nodes-declarative.md).
- **One implementation per rule.** Shared helpers live in `nodes/Nudgis/GenericFunctions.ts`. Never copy a rule into a second place, and never generate expression text from TypeScript.
- **The Nudgis API is the reference.** Check parameter names and formats in the [API documentation](https://ubicast.tv/static/mediaserver/docs/api/) (and in the MediaServer source when it is at hand) before writing or changing a request. Do not guess.
- **Keep the node safe.** It is usable as an AI tool (`usableAsTool: true`): no operation may return an API key or accept a password. See [Routing](.agents/nodes-declarative.md) and [Properties](.agents/properties.md).
- **`package.json` → `n8n`** lists the built node and credential files; update it when one is added, renamed or removed.
- **Version changes go with `CHANGELOG.md`.** See [Versioning and release](.agents/versioning.md).
- **Git operations are done by the user**, never by the agent: no stage, commit, tag or push. Summarize the modified files and stop.

## Additional documentation

- [Architecture](.agents/nodes.md) — file layout, resources, operations and endpoints, shared helpers, how to add an operation
- [Routing](.agents/nodes-declarative.md) — declarative requests, output shaping, expressions, `preSend`
- [Code in the node](.agents/nodes-programmatic.md) — `preSend` functions, `loadOptions`, typing and error rules
- [Properties](.agents/properties.md) — naming, `displayOptions`, collections, shared option lists, descriptions
- [Credentials](.agents/credentials.md) — the `nudgisApi` credential and how requests are authenticated
- [Versioning and release](.agents/versioning.md) — node version, breaking changes, changelog, publication
- [Workflow](.agents/workflow.md) — how to work on a change and how to verify it
- [Testing](.agents/testing.md) — unit, request and end-to-end tests, how to write and run them
