import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import {
	copyFixture,
	requiredEnvironmentVariable,
	runOperation,
	startN8n,
	stopN8n,
} from './n8n-container';

describe('media lifecycle', () => {
	const title = `n8n-nodes-nudgis e2e ${Date.now()}`;
	let mediaId: string | undefined;

	const getMedia = () => runOperation({ resource: 'media', operation: 'getmedia', mediaId });
	const deleteMedia = () =>
		runOperation({
			resource: 'media',
			operation: 'deletemedia',
			mediaDeleteId: mediaId,
			mediaDeleteForce: true,
		});

	beforeAll(async () => {
		await startN8n(
			requiredEnvironmentVariable('NUDGIS_E2E_URL'),
			requiredEnvironmentVariable('NUDGIS_E2E_API_KEY'),
		);
		await copyFixture('sample.mp4');
		await copyFixture('sample.vtt');
	});

	afterAll(async () => {
		if (mediaId) {
			await deleteMedia();
		}
		await stopN8n();
	});

	it('uploads a media', async () => {
		const [uploaded] = await runOperation(
			{
				resource: 'media',
				operation: 'uploadmedia',
				mediaTitle: title,
				additionalFieldsMediaAdd: { mediaPublished: 'false', mediaUnlisted: 'true' },
			},
			'sample.mp4',
		);

		expect(uploaded.oid).toMatch(/^v/);
		mediaId = String(uploaded.oid);
	});

	it('returns the uploaded media', async () => {
		const [media] = await getMedia();

		expect(media.info).toMatchObject({ oid: mediaId, title });
	});

	it('edits the media', async () => {
		await runOperation({
			resource: 'media',
			operation: 'editmedia',
			mediaEditId: mediaId,
			mediaEditTitle: `${title} edited`,
		});

		const [media] = await getMedia();
		expect(media.info).toMatchObject({ title: `${title} edited` });
	});

	it('uploads a subtitle and returns its URL', async () => {
		await runOperation(
			{
				resource: 'subtitle',
				operation: 'uploadsubtitle',
				mediaSubtitleId: mediaId,
				mediaSubtitleLanguage: 'fre',
			},
			'sample.vtt',
		);

		const subtitles = await runOperation({
			resource: 'subtitle',
			operation: 'getsubtitleurl',
			mediaDownloadId: mediaId,
			subtitleLanguage: 'fre',
		});
		expect(subtitles).toEqual([{ language: 'fre', file: expect.stringContaining('/') }]);
	});

	it('deletes the media', async () => {
		await deleteMedia();

		await expect(getMedia()).rejects.toThrow();
		mediaId = undefined;
	});
});
