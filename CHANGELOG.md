# Changelog

## 1.0.4

- Add the Move Media operation, to move a media to a channel given by its ID, path or
  reference, or to the personal channel of its speaker.
- Edit Media no longer moves a media: its fields Channel Parent ID, Channel Parent Path and
  Channel Parent Reference are replaced by the Move Media operation.
- Upload Media has a single Destination Channel field (default channel, channel ID, path or
  reference, or the personal channel of the speaker), replacing the three Channel Parent fields.
- Fix: Edit Media no longer sends the speaker name as channel, which moved the media into a
  channel named after the speaker.

## 1.0.3

- Changes for n8n linting submission process

## 1.0.2

- No change to the node. Replaces 1.0.1, which was unpublished, and carries the updated
  package description.

## 1.0.1 (unpublished)

- No change to the node. First version published through GitHub Actions, with an npm provenance
  statement.

## 1.0.0

- Initial release of the Nudgis node: media (upload, edit, get, get URL, search, delete),
  annotations (add), subtitles (upload, get URL), audio tracks (upload) and users (add, edit, get,
  list, notify).
