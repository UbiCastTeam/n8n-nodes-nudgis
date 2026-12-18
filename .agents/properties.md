# Properties

How the fields of the node are declared. Also read [Architecture](nodes.md).

## Names

- `name` is camelCase and made of full words, prefixed by its context so that it is unique in the node: `mediaEditTitle`, `mediaSubtitleFile`, `userNotifyEmail`.
- A field that identifies the target of an operation says so: `userEditIdentityEmail`, not `userEditEmail`.
- **Names and option values are saved in users' workflows.** Once a version is published, renaming or removing one breaks those workflows (see [Versioning and release](versioning.md)).

## `displayOptions`

Each per-operation file starts with a constant holding the conditions of the operation, used by every field of the file:

```typescript
const showOnlyForUserNotify = {
	operation: ['notifyuser'],
	resource: ['user'],
};
```

A field that also depends on another field spreads the constant and adds its own condition:

```typescript
displayOptions: {
	show: {
		...showOnlyForUserNotify,
		userNotifyIdentity: ['userid'],
	},
},
```

## Required and optional fields

- What the API requires is a top-level field with `required: true`.
- Everything optional goes in one `collection` named `additionalFields…`, labelled `Additional Fields`, with `placeholder: 'Add Field'` and `default: {}`. Its options are sorted alphabetically by `displayName`.
- An optional field has an empty default. Never put a value in a default that would be sent as it is (a bare prefix, for instance).

## Recurring fields

- **Language**: `type: 'options'`, `options: languageOptions`.
- **Optional flag of a media** (Published, Unlisted): `type: 'options'`, `options: yesNoUndefinedOptions`, `default: 'undefined'`. `Undefined` is the visible default of a field added to the collection and means "do not send"; convert with `toYesNo`.
- **Channel**: given by ID, path or reference. The user types the bare value; `channelIdentifier` adds the `mscid-` / `mscpath-` / `mscref-` prefix, and does not add it twice. A fourth choice, the personal channel of the speaker, sends the keyword `mscspeaker`. Upload Media and Move Media both have a visible `Destination Channel` selector (`Channel ID`, `Channel Path`, `Channel Reference`, `Speaker's Personal Channel`) and one field per choice; Upload Media adds `Default Channel`, its default, which sends no channel. A choice that leaves the channel empty is an error, not a silent fallback. Edit Media never sends a channel: moving a media is the job of Move Media, because on `medias/edit` Nudgis resolves `mscspeaker` from the speaker already saved on the media, not from the one sent in the same request.
- **File to upload**: a `string` field holding the name of the input binary field, `default: 'data'`.
- **User to act on**: by ID or email, with a selector and one field per choice (see `user/get.ts`, `user/notify.ts`).
- **Dropdown loaded from the API**: `typeOptions: { loadOptionsMethod: '…' }` with a method of `Nudgis.node.ts`. Follow the wording of the existing dropdowns: a label such as `Annotation Type Name or ID` and a description that offers the expression alternative.

## Texts

- `displayName` is in Title Case.
- A `description` says what the value is, in one sentence without a final period; several sentences each end with a period. A boolean description starts with `Whether`.
- Give an example in `placeholder` or `hint` when the format is not obvious (`v123456789abcdefghij`).
- n8n's lint checks these wordings; run `npm run lint:fix`, then `make lint`.

## Sensitive values

A node parameter is stored in clear in the workflow, whatever its `typeOptions`. Do not add a field for a secret (a user password, an API key): use an API flow that needs none, such as **Notify User**, which lets the user choose a password from an email.
