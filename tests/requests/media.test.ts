import { describe, expect, it } from 'vitest';
import { resolveRequest } from '../request-helpers';

const videoFile = {
	binaryField: 'data',
	fileName: 'clip.mp4',
	mimeType: 'video/mp4',
	content: 'video content',
};
const uploadedVideo = { fileName: 'clip.mp4', mimeType: 'video/mp4', size: 13 };

describe('Upload Media', () => {
	const uploadMedia = { resource: 'media', operation: 'uploadmedia', mediaTitle: 'Lecture 1' };

	it('sends only the file and the title when nothing else is set', async () => {
		const request = await resolveRequest(uploadMedia, videoFile);

		expect(request.method).toBe('POST');
		expect(request.url).toBe('/api/v2/medias/add/');
		expect(request.body).toEqual({ file: uploadedVideo, title: 'Lecture 1' });
	});

	it('leaves the publication flags to the channel defaults when they are Undefined', async () => {
		const request = await resolveRequest(
			{
				...uploadMedia,
				additionalFieldsMediaAdd: { mediaPublished: 'undefined', mediaUnlisted: 'undefined' },
			},
			videoFile,
		);

		expect(request.body).toEqual({ file: uploadedVideo, title: 'Lecture 1' });
	});

	it('sends every optional field under its API name', async () => {
		const request = await resolveRequest(
			{
				...uploadMedia,
				mediaDescription: 'Introduction',
				mediaCategories: ['first-year', 'physics'],
				additionalFieldsMediaAdd: {
					mediaChannelRef: '12345',
					mediaCreationDate: '2026-12-02T10:30:00',
					mediaEndPublicationDate: '2027-01-01T00:00:00',
					mediaExternalReference: 'REF-42',
					mediaLanguage: 'fre',
					mediaPublished: 'true',
					mediaSpeakerEmail: 'ada@example.com',
					mediaSpeakerID: 'ada',
					mediaSpeakerName: 'Ada',
					mediaUnlisted: 'false',
				},
			},
			videoFile,
		);

		expect(request.body).toEqual({
			file: uploadedVideo,
			title: 'Lecture 1',
			description: 'Introduction',
			categories: 'first-year\nphysics',
			channel: 'mscref-12345',
			creation: '2026-12-02 10:30:00',
			end_publication_date: '2027-01-01 00:00:00',
			external_ref: 'REF-42',
			language: 'fre',
			speaker_email: 'ada@example.com',
			speaker_id: 'ada',
			speaker_name: 'Ada',
			unlisted: 'no',
			validated: 'yes',
		});
	});

	it('sends a single channel when several channel fields are filled', async () => {
		const request = await resolveRequest(
			{
				...uploadMedia,
				additionalFieldsMediaAdd: { mediaChannelID: 'c1251427e17b7o2plfg', mediaChannelPath: 'Main' },
			},
			videoFile,
		);

		expect(request.body).toMatchObject({ channel: 'mscid-c1251427e17b7o2plfg' });
	});

	it('fails when the input item has no file in the given binary field', async () => {
		await expect(resolveRequest(uploadMedia)).rejects.toThrow('no binary field "data"');
	});
});

describe('Edit Media', () => {
	const editMedia = { resource: 'media', operation: 'editmedia', mediaEditId: 'v123' };

	it('sends only the media ID when nothing is edited', async () => {
		const request = await resolveRequest(editMedia);

		expect(request.method).toBe('POST');
		expect(request.url).toBe('/api/v2/medias/edit/');
		expect(request.body).toEqual({ oid: 'v123', channel_create: 'yes' });
	});

	it('sends the edited fields under their API names', async () => {
		const request = await resolveRequest({
			...editMedia,
			mediaEditTitle: 'Lecture 2',
			mediaEditDescription: 'Second part',
			mediaCategories: ['first-year', 'physics'],
			additionalFieldsMediaEdit: {
				mediaEditChannelPath: 'Main channel/Sub channel',
				mediaEditCreationDate: '2026-12-02T10:30:00',
				mediaEditEndPublicationDate: '2027-01-01T00:00:00',
				mediaEditExternalReference: 'REF-42',
				mediaEditLanguage: 'fre',
				mediaEditPublished: 'false',
				mediaEditSpeakerEmail: 'ada@example.com',
				mediaEditSpeakerID: 'ada',
				mediaEditSpeakerName: 'Ada',
				mediaEditUnlisted: 'true',
			},
		});

		expect(request.body).toEqual({
			oid: 'v123',
			title: 'Lecture 2',
			description: 'Second part',
			categories: 'first-year\nphysics',
			channel: 'mscpath-Main channel/Sub channel',
			channel_create: 'yes',
			creation: '2026-12-02 10:30:00',
			end_publication_date: '2027-01-01 00:00:00',
			external_ref: 'REF-42',
			language: 'fre',
			speaker: 'Ada',
			speaker_email: 'ada@example.com',
			speaker_id: 'ada',
			unlisted: 'yes',
			validated: 'no',
		});
	});

	it('uses the speaker name as channel when no channel field is filled', async () => {
		const request = await resolveRequest({
			...editMedia,
			additionalFieldsMediaEdit: { mediaEditSpeakerName: 'Ada' },
		});

		expect(request.body).toMatchObject({ channel: 'Ada', speaker: 'Ada' });
	});

	it('sends nothing for the flags left on Undefined', async () => {
		const request = await resolveRequest({
			...editMedia,
			additionalFieldsMediaEdit: { mediaEditPublished: 'undefined', mediaEditUnlisted: 'undefined' },
		});

		expect(request.body).toEqual({ oid: 'v123', channel_create: 'yes' });
	});

	it('sends an empty end of publication date, which removes the date', async () => {
		const request = await resolveRequest({
			...editMedia,
			additionalFieldsMediaEdit: { mediaEditEndPublicationDate: '' },
		});

		expect(request.body).toMatchObject({ end_publication_date: '' });
	});
});

describe('Get Media', () => {
	it('asks for the media by its ID', async () => {
		const request = await resolveRequest({
			resource: 'media',
			operation: 'getmedia',
			mediaId: 'v123',
		});

		expect(request.method).toBe('GET');
		expect(request.url).toBe('/api/v2/medias/get/');
		expect(request.qs).toEqual({ oid: 'v123' });
	});
});

describe('Get Media URL', () => {
	it('asks for the MP4 in high quality by default, without redirect', async () => {
		const request = await resolveRequest({
			resource: 'media',
			operation: 'getmediaurl',
			mediaDownloadId: 'v123',
		});

		expect(request.method).toBe('GET');
		expect(request.url).toBe('/api/v2/download/');
		expect(request.qs).toEqual({ oid: 'v123', formats: 'mp4', quality: 'high', redirect: 'no' });
	});
});

describe('Search Media', () => {
	const searchMedia = { resource: 'media', operation: 'searchmedia', mediaKeyword: 'intro' };

	it('searches every type of content and lets Nudgis choose the fields by default', async () => {
		const request = await resolveRequest(searchMedia);

		expect(request.method).toBe('GET');
		expect(request.url).toBe('/api/v2/search/');
		expect(request.qs).toEqual({ search: 'intro', exact: 'no', content: 'vclp' });
	});

	it('sends the chosen fields, the exact match and the types of content', async () => {
		const request = await resolveRequest({
			...searchMedia,
			mediaExact: true,
			mediaFields: ['company', 'title'],
			mediaType: ['v', 'l'],
		});

		expect(request.qs).toEqual({
			search: 'intro',
			exact: 'yes',
			fields: 'company_title',
			content: 'vl',
		});
	});
});

describe('Delete Media', () => {
	const deleteMedia = { resource: 'media', operation: 'deletemedia', mediaDeleteId: 'v123' };

	it('moves the media to the recycle bin by default', async () => {
		const request = await resolveRequest(deleteMedia);

		expect(request.method).toBe('POST');
		expect(request.url).toBe('/api/v2/medias/delete/');
		expect(request.body).toEqual({ oid: 'v123', force: 'no' });
	});

	it('deletes permanently when Force Delete is on', async () => {
		const request = await resolveRequest({ ...deleteMedia, mediaDeleteForce: true });

		expect(request.body).toEqual({ oid: 'v123', force: 'yes' });
	});
});
