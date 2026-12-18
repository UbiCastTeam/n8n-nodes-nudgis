import type { INodeProperties } from 'n8n-workflow';

const showOnlyForMediaMove = {
	operation: ['movemedia'],
	resource: ['media'],
};

export const mediaMove: INodeProperties[] = [
	{
		displayName: 'Media ID',
		name: 'mediaMoveId',
		type: 'string',
		required: true,
		hint: 'Enter a media ID like v123456789abcdefghij',
		placeholder: 'v123456789abcdefghij',
		displayOptions: { show: showOnlyForMediaMove },
		default: '',
		description: "The media's ID to move",
	},
	{
		displayName: 'Destination Channel',
		name: 'mediaMoveDestination',
		type: 'options',
		displayOptions: { show: showOnlyForMediaMove },
		default: 'channelid',
		description: 'The channel to which the media is moved',
		options: [
			{
				name: 'Channel ID',
				value: 'channelid',
			},
			{
				name: 'Channel Path',
				value: 'channelpath',
			},
			{
				name: 'Channel Reference',
				value: 'channelreference',
			},
			{
				name: "Speaker's Personal Channel",
				value: 'speakerchannel',
				description: 'The personal channel of the first speaker already saved on the media',
			},
		],
	},
	{
		displayName: 'Channel ID',
		name: 'mediaMoveChannelID',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'c1251427e17b7o2plfg',
		description:
			'Unique identifier of the destination channel (20 characters beginning with c and containing only letters and digits). The mscid- prefix is added automatically.',
		displayOptions: {
			show: {
				...showOnlyForMediaMove,
				mediaMoveDestination: ['channelid'],
			},
		},
	},
	{
		displayName: 'Channel Path',
		name: 'mediaMoveChannelPath',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'Main channel title/Sub channel title',
		description:
			'Path of the destination channel, with the channel titles separated by a slash. The mscpath- prefix is added automatically.',
		displayOptions: {
			show: {
				...showOnlyForMediaMove,
				mediaMoveDestination: ['channelpath'],
			},
		},
	},
	{
		displayName: 'Channel Reference',
		name: 'mediaMoveChannelRef',
		type: 'string',
		required: true,
		default: '',
		placeholder: '12345',
		description:
			'External reference of the destination channel. The mscref- prefix is added automatically.',
		displayOptions: {
			show: {
				...showOnlyForMediaMove,
				mediaMoveDestination: ['channelreference'],
			},
		},
	},
];
