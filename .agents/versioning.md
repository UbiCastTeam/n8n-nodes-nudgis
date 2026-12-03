# Versioning and release

## Node version

`Nudgis.node.ts` declares `version: 1`. The node is declarative, so it supports **light versioning** only (`version: [1, 1.1]`), not n8n's full versioning.

Parameter names, option values and collection names are saved in users' workflows. Once a package version is published:

- **Adding** an operation or an optional field is not breaking.
- **Renaming or removing** a parameter or an option value, or changing what an existing field sends, is breaking. Add a node version and keep the old behaviour for the old one:

```typescript
version: [1, 1.1],
// …
displayOptions: {
	show: {
		...showOnlyForMediaEdit,
		'@version': [{ _cnd: { gte: 1.1 } }],
	},
},
```

Do not add a node version for a change that breaks nothing, and raise a breaking change with the user before making it.

## Package version and changelog

The package version is in `package.json`. Any change of version comes with its entry in `CHANGELOG.md`: one `## X.Y.Z` section, with bullets written for the users of the node (operations added, behaviour changed, fixes).

## Release

The release is run by the user, not by the agent: it commits, tags and pushes.

1. `npm run release` (`n8n-node release`) lints, builds, asks for the version bump, updates the changelog, commits, tags and pushes.
2. The tag (`X.Y.Z`, no `v` prefix) triggers `.github/workflows/publish.yml`, which lints, builds and **stages** the version on npm (`npm stage publish`) with a provenance statement, as n8n requires for community nodes. A staged version is not public.
3. A maintainer with write access to the package approves the staged version with two-factor authentication, on npmjs.com ("Staged Packages" tab) or with `npm stage approve <stage-id>`. Only then is the version installable.
4. npm authentication is OIDC trusted publishing: no secret is stored in the repository. The header of `publish.yml` documents the one-time setup on npmjs.com.

Never publish or stage from a local machine: the version would carry no provenance, and a published version number cannot be reused.

The agent's part stops before step 1: code, `CHANGELOG.md` text if asked, lint and build green, summary of the modified files.

## CI

`.github/workflows/ci.yml` runs on pull requests and on pushes to `main`: `npm ci --ignore-scripts`, `npm run lint`, `npm run build`.

Both workflows install with `--ignore-scripts`: lint and build need no native module, and `isolated-vm` (a dependency of `n8n-workflow`) fails to compile on a Node version it ships no prebuilt binary for.
