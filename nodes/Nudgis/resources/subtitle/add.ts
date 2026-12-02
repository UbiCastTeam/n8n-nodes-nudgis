import type { INodeProperties } from 'n8n-workflow';
import { languageOptions } from '../../GenericFunctions';

const showOnlyForMediaSubtitle = {
	operation: ['uploadsubtitle'],
	resource: ['subtitle'],
};

export const subtitleAdd: INodeProperties[] = [
	{
		displayName: 'Media ID',
		name: 'mediaSubtitleId',
		type: 'string',
		required: true,
		default: '',
		hint: 'Enter a media ID like v123456789abcdefghij',
		placeholder: 'v123456789abcdefghij',
		description: 'The object ID of the media to which the subtitle will be added',
		displayOptions: { show: showOnlyForMediaSubtitle },
	},
	{
		displayName: 'Subtitle Title',
		name: 'mediaSubtitleTitle',
		type: 'string',
		default: '',
		placeholder: 'English 🏴󠁧󠁢󠁥󠁮󠁧󠁿',
		description: 'Optional subtitle title. Defaults to the uploaded file name.',
		displayOptions: { show: showOnlyForMediaSubtitle },
	},
	{
		displayName: 'Subtitle Language',
		name: 'mediaSubtitleLanguage',
		type: 'options',
		options: languageOptions,
		default: 'eng',
		description: 'The subtitle language. By default, the video language is used or the site language if the video has no language set.',
		displayOptions: { show: showOnlyForMediaSubtitle },

	},
	{
		displayName: 'Subtitle File',
		name: 'mediaSubtitleFile',
		type: 'string',
		required: true,
		default: 'data',
		placeholder: 'data',
		description: 'Input binary property containing the .srt or .vtt subtitle file',
		displayOptions: { show: showOnlyForMediaSubtitle },
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFieldsMediaSubtitle',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: showOnlyForMediaSubtitle },
		options: [
			{
				displayName: 'Validated',
				name: 'mediaSubtitleValidated',
				type: 'boolean',
				default: false,
				description: 'Whether the subtitle should be published',
			}
		]
	},
];
