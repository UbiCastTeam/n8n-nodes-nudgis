import type { INodeProperties } from 'n8n-workflow';

const showOnlyForMediaDelete = {
	operation: ['deletemedia'],
	resource: ['media'],
};

export const mediaDelete: INodeProperties[] = [
	{
		displayName: 'Media ID',
		name: 'mediaDeleteId',
		type: 'string',
		required: true,
		hint: 'Enter a media ID like v123456789abcdefghij',
		placeholder: 'v123456789abcdefghij',
		displayOptions: { show: showOnlyForMediaDelete },
		default: '',
		description: "The media's ID to delete",
	},
	{
		displayName: 'Force Delete',
		name: 'mediaDeleteForce',
		type: 'boolean',
		description: 'Whether the recycle bin feature is enabled, you can force a real deletion with this parameter',
		displayOptions: { show: showOnlyForMediaDelete },
		default: false,
	},
];