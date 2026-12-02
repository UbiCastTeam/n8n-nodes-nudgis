import type { INodeProperties } from 'n8n-workflow';
import { languageOptions } from '../../GenericFunctions';

const showOnlyForMediaAudioTrack = {
	operation: ['uploadaudiotrack'],
	resource: ['audiotrack'],
};

export const audiotrackAdd: INodeProperties[] = [
	{
		displayName: 'Media ID',
		name: 'mediaAudioTrackId',
		type: 'string',
		required: true,
		default: '',
		hint: 'Enter a media ID like v123456789abcdefghij',
		placeholder: 'v123456789abcdefghij',
		description: 'The object ID of the media to which the audio track will be added',
		displayOptions: { show: showOnlyForMediaAudioTrack },
	},
	{
		displayName: 'Audio Track Title',
		name: 'mediaAudioTrackTitle',
		type: 'string',
		default: '',
		placeholder: 'English 🏴󠁧󠁢󠁥󠁮󠁧󠁿',
		description: 'The desired title for this track',
		displayOptions: { show: showOnlyForMediaAudioTrack },
	},
	{
		displayName: 'Audio Track Language',
		name: 'mediaAudioTrackLanguage',
		type: 'options',
		options: languageOptions,
		default: 'eng',
		description: 'The audio track language code',
		displayOptions: { show: showOnlyForMediaAudioTrack },

	},
	{
		displayName: 'Audio Track File',
		name: 'mediaAudioTrackFile',
		type: 'string',
		required: true,
		default: 'data',
		placeholder: 'data',
		description: 'Input binary property containing the audio file',
		displayOptions: { show: showOnlyForMediaAudioTrack },
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFieldsMediaAudioTrack',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: showOnlyForMediaAudioTrack },
		options: [
			{
				displayName: 'Contains Description',
				name: 'mediaAudioTrackDescription',
				type: 'boolean',
				default: false,
				description: 'Whether the audio track is for audio description',
			}
		]
	},
];