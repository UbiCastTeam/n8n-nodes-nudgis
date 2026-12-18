# Architecture

## File layout

```
credentials/NudgisApi.credentials.ts   the nudgisApi credential
icons/nudgis.svg, nudgis.dark.svg      light and dark icons of the node and of the credential
nodes/Nudgis/
├── Nudgis.node.ts                     node description, loadOptions methods
├── Nudgis.node.json                   codex metadata (category, documentation links)
├── GenericFunctions.ts                shared option lists and helpers
└── resources/<resource>/
    ├── index.ts                       the Operation selector with its routing, preSend functions
    └── <operation>.ts                 the fields of one operation
```

`package.json` → `n8n` points at the built files (`dist/credentials/NudgisApi.credentials.js`, `dist/nodes/Nudgis/Nudgis.node.js`).

## How the node is assembled

`Nudgis.node.ts` declares the `Resource` selector, then spreads one `<resource>Information` array per resource. `requestDefaults` only sets `baseURL` from the credential; authentication comes from the credential itself (see [Credentials](credentials.md)).

Each `resources/<resource>/index.ts` exports `<resource>Information`:

1. the `Operation` property, shown only for that resource, with one option per operation; the option carries the `routing` (method, URL, query string or body, output shaping);
2. the fields of every operation, spread from the per-operation files.

Each per-operation file exports an array named `<resource><Operation>` (`mediaAdd`, `userNotify`, …) and starts with a `showOnlyFor…` constant holding its `operation` and `resource` conditions.

## Resources, operations and endpoints

| Resource     | Operation          | Request                                 | Code                       |
| ------------ | ------------------ | --------------------------------------- | -------------------------- |
| `annotation` | Add Annotation     | `POST /api/v2/annotations/post/`        | —                          |
| `audiotrack` | Upload Audio Track | `POST /api/v2/medias/audio/tracks/add/` | `preSend` (file)           |
| `media`      | Upload Media       | `POST /api/v2/medias/add/`              | `preSend` (file)           |
| `media`      | Get Media          | `GET /api/v2/medias/get/`               | —                          |
| `media`      | Get Media URL      | `GET /api/v2/download/`                 | —                          |
| `media`      | Search Media       | `GET /api/v2/search/`                   | —                          |
| `media`      | Edit Media         | `POST /api/v2/medias/edit/`             | `preSend` (dates, flags)   |
| `media`      | Move Media         | `POST /api/v2/medias/edit/`             | `preSend` (channel)        |
| `media`      | Delete Media       | `POST /api/v2/medias/delete/`           | —                          |
| `subtitle`   | Upload Subtitle    | `POST /api/v2/subtitles/add/`           | `preSend` (file)           |
| `subtitle`   | Get Subtitle URL   | `GET /api/v2/subtitles/`                | `postReceive`              |
| `user`       | Add User           | `POST /api/v2/users/add/`               | `postReceive`              |
| `user`       | Get User           | `GET /api/v2/users/get/`                | —                          |
| `user`       | Get Users          | `GET /api/v2/users/`                    | `postReceive`              |
| `user`       | Edit User          | `POST /api/v2/users/edit/`              | `postReceive`              |
| `user`       | Notify User        | `POST /api/v2/users/notify/`            | —                          |

Two dropdowns are loaded from the API by `methods.loadOptions` in `Nudgis.node.ts`: `getCategories` (`GET /api/v2/categories/`) and `getAnnotationType` (`GET /api/v2/annotations/types/list/`). The annotation types kept are the chapters, plus the types that are editorial, non social, non internal and enabled.

## Shared helpers (`GenericFunctions.ts`)

| Export                                  | Use                                                                                     |
| --------------------------------------- | --------------------------------------------------------------------------------------- |
| `languageOptions`                       | The language list (ISO 639-2B codes) of every language field                             |
| `yesNoUndefinedOptions`                 | The Undefined / Yes / No choices of optional flags                                       |
| `apiRequest(context, method, path)`     | Authenticated request for `loadOptions`                                                  |
| `createFileFormData(context, name)`     | Builds the `FormData` of an upload from a binary field; fails if the field is missing    |
| `appendFilledFields(formData, fields)`  | Appends only the fields that have a value                                                |
| `channelIdentifier(id, path, reference, speakerChannel)` | Returns the first filled value with its `mscid-` / `mscpath-` / `mscref-` prefix, or `mscspeaker` when only the flag is set |
| `toYesNo(value)`                        | Boolean or Yes/No/Undefined choice → `yes`, `no` or nothing                              |
| `toNudgisDate(date)`                    | n8n date without time zone → `YYYY-MM-DD HH:MM:SS`; dates with a time zone pass through  |

A helper used by more than one operation belongs here, not in a resource file.

## Adding an operation

1. Check the endpoint in the [Nudgis API documentation](https://ubicast.tv/static/mediaserver/docs/api/): parameter names, formats, response.
2. Create `resources/<resource>/<operation>.ts` with the fields, following a sibling file.
3. In `resources/<resource>/index.ts`, add the option with its `routing` to the `Operation` property and spread the new fields at the end of the array.
4. Add the operation to the list in `README.md`.
5. Lint and build (see [Workflow](workflow.md)).

A new resource also needs its entry in the `Resource` selector and its spread in `Nudgis.node.ts`.
