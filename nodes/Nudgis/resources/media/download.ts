import type { INodeProperties } from 'n8n-workflow';

const showOnlyForMediaDownload = {
	operation: ['getmediaurl'],
	resource: ['media'],
};

export const mediaDownload: INodeProperties[] = [
	{
		displayName: 'Media ID',
		name: 'mediaDownloadId',
		type: 'string',
		required: true,
		hint: 'Enter a media ID like v123456789abcdefghij',
		displayOptions: { show: showOnlyForMediaDownload },
		default: '',
		description: "The media ID to retrieve",
	},
	{
		displayName: 'Media Format',
		name: 'mediaFormat',
		type: 'options',
		displayOptions: { show: showOnlyForMediaDownload },
		description: 'Specify the desired resource format. For example: mp4 or mp3.',
		default: 'mp4',
		options: [
			{
				name: 'MP3',
				value: 'mp3',
			},
			{
				name: 'MP4',
				value: 'mp4',
			},
		],
	},
	{
		displayName: 'Media Quality',
		name: 'mediaQuality',
		type: 'options',
		displayOptions: { show: showOnlyForMediaDownload },
		description: 'Specify the desired resource quality. Possible values: low or high, default is high.',
		default: 'high',
		options: [
			{
				name: 'Low',
				value: 'low',
			},
			{
				name: 'High',
				value: 'high',
			},
		],
	},
];