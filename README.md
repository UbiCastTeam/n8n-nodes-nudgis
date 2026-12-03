# n8n-nodes-nudgis

This is an n8n community node. It lets you use **Nudgis** (by **UbiCast**) in your n8n workflows.

Nudgis is an enterprise and educational video platform used to host, enrich, search and broadcast on-demand videos and live streams.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

- [Installation](#installation)
- [Operations](#operations)
- [Credentials](#credentials)
- [Compatibility](#compatibility)
- [Usage](#usage)
- [Development](#development)
- [Resources](#resources)
- [Version history](#version-history)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

1. Go to **Settings > Community Nodes** in your n8n instance.
2. Select **Install**.
3. Enter `n8n-nodes-nudgis` in **Enter npm package name**.
4. Agree to the risks of using community nodes and select **Install**.

## Operations

### Media

- **Upload Media**: upload a media file to Nudgis.
- **Get Media**: retrieve the metadata of a media item from its object ID (for example `v1255eaa4b0c7aw3qdha`).
- **Get Media URL**: retrieve the download link of the audio or video resource of a media item.
- **Search Media**: search media items.
- **Edit Media**: update the metadata of a media item.
- **Delete Media**: delete a media item.

### Annotation

- **Add Annotation**: add an editorial annotation to a media item.

### Audio Track

- **Upload Audio Track**: upload an audio file as an audio track of a media item.

### Subtitle

- **Upload Subtitle**: upload a subtitle file to a media item.
- **Get Subtitle URL**: retrieve the subtitle download links of a media item.

### User

- **Add User**: add a user to Nudgis.
- **Get User**: retrieve a user from their ID or email.
- **Edit User**: update the profile and the storage quota of a user, identified by email.
- **Notify User**: email a user about their account, identified by ID or email. The email lets the user choose a password when the account has a local one.

## Credentials

Use a dedicated user account on your Nudgis platform, with the permissions needed by the operations you intend to run. The user operations require the permission to change users.

The API key of an account can be found in its [my profile page](https://support.ubicast.eu/hc/en-gb/articles/15301419473308-Nudgis-API-use-case#h_01JMMP0TW5341KAWCFQVN02MBC).

Credential fields in n8n:

- **Nudgis URL**: the base URL of your Nudgis platform (for example `https://nudgis.your-organization.com`).
- **Nudgis API Key**: the API key of the account dedicated to n8n.

## Compatibility

This node uses the Nudgis API v2. UbiCast started to develop it with n8n version 2.45.

## Usage

### Nudgis object IDs

Nudgis prefixes its object identifiers according to the content type:

- `v...`: on-demand video (for example `v1255eaa4b0c7aw3qdha`)
- `l...`: live stream
- `p...`: photos
- `c...`: channel

### File uploads

**Upload Media**, **Upload Audio Track** and **Upload Subtitle** read the file from a binary field of the input item. Give the name of that field (default: `data`), as produced by a previous node such as _Read/Write Files from Disk_ or _HTTP Request_.

## Development

Commands are `make` targets; `make` alone lists them.

- `make install`: install the dependencies.
- `make lint` and `make build`: check and compile the node; both must pass before a change is proposed.
- `make run`: start a local n8n on `http://localhost:5678` with the node loaded. Testing an operation needs a Nudgis platform and an API key.

The conventions of the code base are described in [AGENTS.md](AGENTS.md) and in the [.agents](.agents) folder.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [Nudgis API documentation](https://ubicast.tv/static/mediaserver/docs/api/)
- [UbiCast reference Python client (`mediaserver-client`)](https://github.com/UbiCastTeam/mediaserver-client)
- [UbiCast support](https://support.ubicast.eu/)

## Version history

### 1.0.2

Same node as 1.0.0. Replaces 1.0.1, which was unpublished, and carries the updated package description.

### 1.0.1 (unpublished)

Same node as 1.0.0, published through GitHub Actions with an npm provenance statement.

### 1.0.0

Initial release with support for media, annotations, audio tracks, subtitles and users. See [CHANGELOG.md](CHANGELOG.md).
