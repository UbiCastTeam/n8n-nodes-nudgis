# Testing

Tests run on [Vitest](https://vitest.dev) and live in `tests/`, outside the published package. There are three levels.

| Level         | Folder            | Checks                                                       | Needs                    | Command         |
| ------------- | ----------------- | ------------------------------------------------------------ | ------------------------ | --------------- |
| Unit          | `tests/unit/`     | The helpers of `GenericFunctions.ts`                         | Nothing                  | `make test`     |
| Request       | `tests/requests/` | The request each operation builds from the node parameters   | Nothing                  | `make test`     |
| End-to-end    | `tests/e2e/`      | The node running in a real n8n against a real Nudgis platform | Docker, a Nudgis API key | `make test-e2e` |

`make test` is part of CI (`ci.yml`), on every pull request. The end-to-end tests have their own workflow, `e2e.yml`: it runs every night and on demand from the Actions tab, on the default branch only, with the secrets of the `e2e` GitHub environment. It does not run on pull requests, which do not get secrets when they come from a fork.

## Running tests

Save the output to a log file and read the summary:

```bash
make test > /tmp/test.log 2>&1; grep -E "FAIL|Test Files|Tests " /tmp/test.log
```

A single file or test: `npx vitest run tests/requests/media` or `npx vitest run -t "sends the storage quota"`.

## Request tests

`resolveRequest(parameters, inputFile?)` in `tests/request-helpers.ts` builds the request of an operation the way n8n does: it resolves the declarative `routing.request` with the expression engine of `n8n-workflow`, then runs the `preSend` functions of the operation. It returns `{ method, url, qs, body }`; an upload body comes back as a plain object, with the file described by its name, type and size.

```typescript
it('sends the storage quota', async () => {
	const request = await resolveRequest({
		resource: 'user',
		operation: 'edituser',
		userEditIdentityEmail: 'ada@example.com',
		additionalFields: { userEditStorageQuota: 10 },
	});

	expect(request.body).toEqual({ email: 'ada@example.com', storage_quota: 10 });
});
```

- Give only the parameters a user would set; defaults and hidden fields are handled as in n8n.
- Assert the **whole** `qs` or `body` with `toEqual`, so that a field sent by mistake fails the test as much as a missing one.
- Cover the cases that matter: nothing optional set, every optional field set, a field added but left empty.
- A bug fix comes with the test that fails without it.

What this level does not run is n8n's own request code: the conversion of the body to `multipart/form-data` and the `postReceive` shaping of the output. `operationRouting(resource, operation)` gives access to the declaration when a test must check it (for example that an operation never returns `api_key`); the real behaviour is covered end to end.

## End-to-end tests

`tests/e2e/n8n-container.ts` starts a throwaway n8n in Docker with the **built** node loaded, imports one Nudgis credential, then runs one operation per workflow with the n8n CLI:

- `startN8n(nudgisUrl, apiKey)` / `stopN8n()` in `beforeAll` / `afterAll`;
- `copyFixture(fileName)` to make a file of `tests/e2e/fixtures/` readable by the workflows;
- `runOperation(parameters, inputFileName?)`, which returns the items the node outputs and throws with the output of n8n when the execution fails.

Secrets go in `.env` at the project root, which `make test-e2e` loads when it exists. Copy `.env.dist`, the committed template, and fill it in; `.env` itself is ignored by git and must never be committed.

| Variable             | Use                                                          |
| -------------------- | ------------------------------------------------------------ |
| `NUDGIS_E2E_URL`     | Base URL of the Nudgis platform under test                   |
| `NUDGIS_E2E_API_KEY` | API key of a dedicated account; the user tests need the permission to change users |
| `N8N_E2E_IMAGE`      | Optional n8n image, `n8nio/n8n:2.50.6` by default (not a secret: set it in the shell) |

A variable already set in the shell is replaced by the value of `.env`.

Rules:

- **Use a test platform, never production.** The tests create a media and a user.
- **A test cleans up what it creates**, in `afterAll`, even when an assertion failed: the media is deleted permanently, the user is deleted through the API since the node has no such operation.
- **No email is sent**: do not run Notify User end to end.
- **The API key never appears in the output**; the harness masks it in what Docker prints.
- `n8n-container.ts` is the only file allowed to disable n8n's Cloud lint rules (process spawning, `process`, `node:` imports): it is test tooling and is not shipped.

## Rules for every level

- **A test never skips itself.** A missing precondition (no build, no API key, no Docker) fails with a message that says what is missing.
- **Simple assertions on observable results**: the request sent, the items returned. No recorder, no custom base class.
- **Shared helpers stay in the two existing files**, `tests/request-helpers.ts` and `tests/e2e/n8n-container.ts`.
- Test names say what the node does for its user (`leaves the publication flags to the channel defaults`), not which function is called.
