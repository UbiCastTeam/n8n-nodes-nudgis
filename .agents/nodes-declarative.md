# Routing

Every operation is a declarative request: the option of the `Operation` property carries a `routing` block, and n8n builds and sends the request. Also read [Architecture](nodes.md).

## Request

```typescript
{
	name: 'Get Users',
	value: 'getusers',
	action: 'Get users',
	description: 'Get a list of users',
	routing: {
		request: {
			method: 'GET',
			url: '/api/v2/users/',
			qs: {
				limit: '={{$parameter.userLimit}}',
			},
		},
		output: {
			postReceive: [{ type: 'rootProperty', properties: { property: 'users' } }],
		},
	},
},
```

- **URLs** are paths on the credential base URL and end with a slash, like every Nudgis endpoint.
- **`GET`** parameters go in `qs`, **`POST`** parameters in `body`.
- **`POST`** requests declare `headers: { 'Content-Type': 'multipart/form-data' }`.
- **Optional values** end with `|| undefined`: an undefined value is left out of the request. Sending an empty string is a different thing for Nudgis (on edit it can clear the field), so only send one on purpose.
- **Booleans** are sent as `yes` / `no`, never `true` / `false`.
- **Several values in one parameter** follow the API: line breaks for `categories`, `_` for the search `fields`, nothing for the search `content` letters.

## Output

Shape the response with `routing.output.postReceive`, declaratively:

- `rootProperty` to return the items of a list as n8n items (`users`, `subtitles`) instead of one wrapper object;
- `filter` to keep some items (the subtitle language);
- `setKeyValue` to return chosen keys only.

**Never return an API key.** The user endpoints answer with the `api_key` of the user:

- Add User and Edit User keep only `id`, `message` (and `changed`) with `setKeyValue`;
- Get User and Get Users return whole user objects, so they end their `postReceive` with the `removeApiKey` function of `GenericFunctions.ts`, the one case where a function is needed because no declarative action removes a key.

Apply one of the two to any new operation whose response carries a secret.

## Expressions

An expression in `routing` is JavaScript in a string, evaluated by n8n at run time. Keep it to what a reader takes in at a glance: a parameter, a default, a `yes`/`no` choice, a `join`.

- A rule that already exists in TypeScript (channel prefix, date format, Yes/No/Undefined choice) is **not** rewritten as an expression. Compute the value in a `preSend` function with the helper from `GenericFunctions.ts`.
- **Never build expression text** with template literals or with a function that returns `={{ … }}`. The result is long, unreadable in n8n, and duplicates logic that can drift.

## `preSend`

Use `routing.send.preSend` when the request needs code: a file upload, or values computed from several fields. n8n first resolves the declarative `request`, then calls each `preSend` function with the resolved options, then sends.

```typescript
routing: {
	request: { method: 'POST', url: '/api/v2/medias/edit/', headers: { … }, body: { … } },
	send: { preSend: [preSendMediaEdit] },
},
```

- **Uploads** replace the body with a `FormData` built by `createFileFormData` and completed with `appendFilledFields` (the code points to n8n issue [#17823](https://github.com/n8n-io/n8n/issues/17823) on this subject).
- **Computed values** are added to the already resolved body; set a key only when its value is defined.
- Read an optional collection in one call, with an object fallback: `this.getNodeParameter('additionalFieldsMediaEdit', {})`. In a `preSend` function the second argument of `getNodeParameter` is the **fallback value**, not an item index: passing `0` makes every unset field come back as `0`.

See [Code in the node](nodes-programmatic.md) for the rules on the functions themselves.
