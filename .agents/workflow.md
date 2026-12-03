# Workflow

How to work on a change in this repository, and how to verify it.

## Before coding

1. **Read the doc for the area**: [Architecture](nodes.md) for any change, plus [Routing](nodes-declarative.md), [Properties](properties.md), [Credentials](credentials.md) or [Versioning and release](versioning.md) as needed.
2. **Check the API.** Look up the endpoint in the [Nudgis API documentation](https://ubicast.tv/static/mediaserver/docs/api/): exact parameter names, accepted values, response. When the documentation is silent or ambiguous, read the MediaServer source if it is available, or ask. A parameter name written from memory fails silently: the node once sent `external_reference` where the API expects `external_ref`, and Nudgis simply ignored it.
3. **Find the sibling.** An operation of the same kind already exists (a `GET` with a query string, a `POST` with a collection, an upload). Follow it instead of introducing a new pattern.
4. **Ask before a design change**: a new resource, a breaking change, an operation that cannot stay declarative, a field that carries a secret.

## While coding

- Fix the cause, not the symptom. If a request is wrong, fix the request, not the field that feeds it.
- Keep one implementation per rule (see [Routing](nodes-declarative.md)).
- Update `README.md` when the list of operations or the credential changes.

## Verify

There is no automated test suite. A change is verified in three steps.

### 1. Lint and build

```bash
make lint > /tmp/lint.log 2>&1; grep -E "error|warning|problems" /tmp/lint.log
make build > /tmp/build.log 2>&1; tail -5 /tmp/build.log
```

Both must be clean. If a fix does not work or a new problem appears, stop and report instead of iterating.

### 2. Check the request without a Nudgis instance

The built node can be exercised with a throwaway script kept **outside** the repository:

- resolve the `routing.request` expressions of an operation with the expression engine of `n8n-workflow` (`new Workflow({ … }).expression.getSimpleParameterValue(…)`), using the real node class from `dist/` as node type;
- call a `preSend` function with a fake context providing `getNodeParameter` and the two binary helpers, and print the resulting body.

Check the cases that matter: nothing optional set, every optional field set, a field added but left empty.

### 3. Run it in n8n

`make run` starts n8n with the node. This step needs a Nudgis instance and an API key, so it is done by the user or with credentials the user provides. State clearly in the summary what was checked on a real instance and what was not.

## When something that worked breaks

Look at the environment before the code: Node and npm versions (`node --version`, `npm --version`), then the history of `package.json` and `package-lock.json`. Read the real error rather than the wrapper message, and reproduce the failing piece alone. Example: n8n "waiting for its database" under `make run` was npm 12 blocking the install script of `sqlite3`, not a database or a node problem.

## Finishing

Summarize what changed, file by file, what was verified and how, and what remains to check. Do not stage, commit or push.
