import type { INodeProperties } from 'n8n-workflow';

const showOnlyForMediaSearch = {
	operation: ['searchmedia'],
	resource: ['media'],
};


export const mediaSearch: INodeProperties[] = [
	{
		displayName: 'Search Exact Match',
		name: 'mediaExact',
		type: 'boolean',
		displayOptions: { show: showOnlyForMediaSearch },
		default: false,
		description: 'Whether to return only exact matches',
	},
	{
		displayName: 'Search Keyword',
		name: 'mediaKeyword',
		type: 'string',
		displayOptions: { show: showOnlyForMediaSearch },
		default: '',
		placeholder: '',
		description: 'Search for the given value. The value is split on spaces unless surrounded with quotes.',
	},
	{
		displayName: 'Search Fields',
		name: 'mediaFields',
		type: 'multiOptions',
		displayOptions: { show: showOnlyForMediaSearch },
		description: 'Selects the fields where words must be found',
		default: [],
		options: [
			{
				name: 'Company',
				value: 'company',
			},
			{
				name: 'Description',
				value: 'description',
			},
			{
				name: 'Keywords',
				value: 'keywords',
			},
			{
				name: 'License',
				value: 'license',
			},
			{
				name: 'Metadata',
				value: 'metadata',
			},
			{
				name: 'Origin',
				value: 'origin',
			},
			{
				name: 'Speaker',
				value: 'speaker',
			},
			{
				name: 'Title',
				value: 'title',
			},
		],
	},

	{
		displayName: 'Media Type',
		name: 'mediaType',
		type: 'multiOptions',
		displayOptions: { show: showOnlyForMediaSearch },
		description: 'Selects the type of content that will be returned',
		default: ['v','c','l','p'],
		options: [
			{
				name: 'Videos',
				value: 'v',
			},
			{
				name: 'Channels',
				value: 'c',
			},
			{
				name: 'Lives',
				value: 'l',
			},
			{
				name: 'Photos',
				value: 'p',
			},

		],
	},
];
