import type { INodeProperties } from 'n8n-workflow';
import { languageOptions } from '../../GenericFunctions';

const showOnlyForSubtitleGet = {
	operation: ['getsubtitleurl'],
	resource: ['subtitle'],
};

export const subtitleGet: INodeProperties[] = [
	{
		displayName: 'Media ID',
		name: 'mediaDownloadId',
		type: 'string',
		required: true,
		hint: 'Enter a media ID like v123456789abcdefghij',
		displayOptions: { show: showOnlyForSubtitleGet },
		default: '',
		description: "The media ID to retrieve",
	},
	{
		displayName: 'Subtitle Language',
		name: 'subtitleLanguage',
		type: 'options',
		options: [{ name: 'All', value: 'all' }, ...languageOptions],
		default: 'all',
		description: 'The subtitle track language code',
		displayOptions: { show: showOnlyForSubtitleGet },

	},
];