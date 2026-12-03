import type { INodeProperties } from 'n8n-workflow';

const showOnlyForMediaGet = {
	operation: ['getmedia'],
	resource: ['media'],
};

export const mediaGet: INodeProperties[] = [
	{
		displayName: 'Media ID',
		name: 'mediaId',
		type: 'string',
		required: true,
		hint: 'Enter a media ID like v123456789abcdefghij',
		displayOptions: { show: showOnlyForMediaGet },
		default: '',
		description: "The media ID to retrieve",
	},
];
