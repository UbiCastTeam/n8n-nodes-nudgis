import { describe, expect, it } from 'vitest';
import { resolveRequest } from '../request-helpers';

describe('Upload Subtitle', () => {
	const uploadSubtitle = {
		resource: 'subtitle',
		operation: 'uploadsubtitle',
		mediaSubtitleId: 'v123',
	};
	const subtitleFile = {
		binaryField: 'data',
		fileName: 'lecture.vtt',
		mimeType: 'text/vtt',
		content: 'WEBVTT',
	};
	const uploadedSubtitle = { fileName: 'lecture.vtt', mimeType: 'text/vtt', size: 6 };

	it('sends the file, the media ID and the default language', async () => {
		const request = await resolveRequest(uploadSubtitle, subtitleFile);

		expect(request.method).toBe('POST');
		expect(request.url).toBe('/api/v2/subtitles/add/');
		expect(request.body).toEqual({ file: uploadedSubtitle, oid: 'v123', lang: 'eng' });
	});

	it('sends the title, the language and the validation when they are set', async () => {
		const request = await resolveRequest(
			{
				...uploadSubtitle,
				mediaSubtitleTitle: 'Français',
				mediaSubtitleLanguage: 'fre',
				additionalFieldsMediaSubtitle: { mediaSubtitleValidated: false },
			},
			subtitleFile,
		);

		expect(request.body).toEqual({
			file: uploadedSubtitle,
			oid: 'v123',
			title: 'Français',
			lang: 'fre',
			validated: 'no',
		});
	});

	it('reads the file from the binary field named in the node', async () => {
		const request = await resolveRequest(
			{ ...uploadSubtitle, mediaSubtitleFile: 'subtitle' },
			{ ...subtitleFile, binaryField: 'subtitle' },
		);

		expect(request.body).toMatchObject({ file: uploadedSubtitle });
	});
});

describe('Get Subtitle URL', () => {
	it('asks for the subtitles of the media', async () => {
		const request = await resolveRequest({
			resource: 'subtitle',
			operation: 'getsubtitleurl',
			mediaDownloadId: 'v123',
		});

		expect(request.method).toBe('GET');
		expect(request.url).toBe('/api/v2/subtitles/');
		expect(request.qs).toEqual({ oid: 'v123' });
	});
});

describe('Upload Audio Track', () => {
	const uploadAudioTrack = {
		resource: 'audiotrack',
		operation: 'uploadaudiotrack',
		mediaAudioTrackId: 'v123',
	};
	const audioFile = {
		binaryField: 'data',
		fileName: 'french.mp3',
		mimeType: 'audio/mpeg',
		content: 'audio',
	};
	const uploadedAudio = { fileName: 'french.mp3', mimeType: 'audio/mpeg', size: 5 };

	it('sends the file, the media ID and the default language', async () => {
		const request = await resolveRequest(uploadAudioTrack, audioFile);

		expect(request.method).toBe('POST');
		expect(request.url).toBe('/api/v2/medias/audio/tracks/add/');
		expect(request.body).toEqual({ file: uploadedAudio, oid: 'v123', language: 'eng' });
	});

	it('sends the title, the language and the audio description flag when they are set', async () => {
		const request = await resolveRequest(
			{
				...uploadAudioTrack,
				mediaAudioTrackTitle: 'Français',
				mediaAudioTrackLanguage: 'fre',
				additionalFieldsMediaAudioTrack: { mediaAudioTrackDescription: true },
			},
			audioFile,
		);

		expect(request.body).toEqual({
			file: uploadedAudio,
			oid: 'v123',
			title: 'Français',
			language: 'fre',
			contains_description: 'yes',
		});
	});
});

describe('Add Annotation', () => {
	const addAnnotation = {
		resource: 'annotation',
		operation: 'addannotation',
		mediaAnnotationId: 'v123',
		mediaAnnotationType: 'chapter',
		mediaAnnotationTime: 15000,
		mediaAnnotationTitle: 'Introduction',
	};

	it('sends the media ID, the type, the time and the title', async () => {
		const request = await resolveRequest(addAnnotation);

		expect(request.method).toBe('POST');
		expect(request.url).toBe('/api/v2/annotations/post/');
		expect(request.body).toEqual({
			oid: 'v123',
			type_slug: 'chapter',
			time: 15000,
			title: 'Introduction',
		});
	});

	it('sends the content when it is set', async () => {
		const request = await resolveRequest({
			...addAnnotation,
			additionalFieldsMediaAddAnnotation: { mediaAnnotationContent: 'Welcome' },
		});

		expect(request.body).toMatchObject({ content: 'Welcome' });
	});
});
