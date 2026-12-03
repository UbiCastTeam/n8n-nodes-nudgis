# Credentials

The package has one credential, `nudgisApi` (`credentials/NudgisApi.credentials.ts`), shown as **Nudgis API**.

## Fields

| Field            | Name        | Notes                                                            |
| ---------------- | ----------- | ---------------------------------------------------------------- |
| Nudgis API Key   | `apiKey`    | `typeOptions: { password: true }`; n8n stores it encrypted       |
| Nudgis URL       | `nudgisUrl` | Base URL of the platform, for example `https://nudgis.ubicast.tv` |

## Authentication

The `authenticate` block adds the key to every request as the `api-key` header, the form the Nudgis API recommends:

```typescript
authenticate: IAuthenticateGeneric = {
	type: 'generic',
	properties: {
		headers: { 'api-key': '={{$credentials.apiKey}}' },
	},
};
```

- This is the **only** place the key is written. Do not repeat the header in the node's `requestDefaults`, and never send the key as an `api_key` query or body parameter.
- Declarative requests get the header automatically. Code goes through `apiRequest` (`GenericFunctions.ts`), which calls `httpRequestWithAuthentication` with this credential.
- The node's `requestDefaults.baseURL` and `apiRequest` both take the URL from `nudgisUrl`.

## Test request

`test` calls `GET /api/v2/` on the given URL. The endpoint answers without a key, but rejects an invalid one with a 403, so the test does tell a wrong key from a right one (checked against MediaServer 14.3.0).

## Permissions

What a key may do depends on the Nudgis account it belongs to. The user operations require the permission to change users (`can_change_users`). Recommend a dedicated account limited to what the workflows need.
