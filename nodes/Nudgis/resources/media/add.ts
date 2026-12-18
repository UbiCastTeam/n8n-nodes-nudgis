import type { INodeProperties } from 'n8n-workflow';
import { languageOptions, yesNoUndefinedOptions } from '../../GenericFunctions';

const showOnlyForMediaAdd = {
	operation: ['uploadmedia'],
	resource: ['media'],
};

export const mediaAdd: INodeProperties[] = [
	{
	  displayName: 'Media File',
	  name: 'mediaFile',
	  type: 'string',
	  required: true,
	  default: 'data',
	  displayOptions: { show: showOnlyForMediaAdd },
	  description: 'Name of the input binary field containing the media file',
	},
	{
		displayName: 'Media Title',
		name: 'mediaTitle',
		type: 'string',
		required: true,
		description: 'Enter the media title',
		displayOptions: { show: showOnlyForMediaAdd },
		default: '',
	},
	{
		displayName: 'Media Description',
		name: 'mediaDescription',
		type: 'string',
		typeOptions: {
			rows: 4,
		},
		displayOptions: { show: showOnlyForMediaAdd },
		default: '',
	},
	{
		displayName: 'Category Names or ID',
		name: 'mediaCategories',
		type: 'multiOptions',
		displayOptions: { show: showOnlyForMediaAdd },
		typeOptions: {
		      loadOptionsMethod: 'getCategories',
		},
		default: [],
		description: 'Categories from Nudgis. Choose from the list, or specify IDs using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
	},
	{
		displayName: 'Destination Channel',
		name: 'mediaDestination',
		type: 'options',
		displayOptions: { show: showOnlyForMediaAdd },
		default: 'defaultchannel',
		description: 'The channel in which the media is added',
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
				name: 'Default Channel',
				value: 'defaultchannel',
				description: 'The default channel of the platform',
			},
			{
				name: "Speaker's Personal Channel",
				value: 'speakerchannel',
				description:
					'The personal channel of the speaker given in Speaker Email or Speaker ID, in Additional Fields',
			},
		],
	},
	{
		displayName: 'Channel ID',
		name: 'mediaChannelID',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'c1251427e17b7o2plfg',
		description:
			'Unique identifier of the destination channel (20 characters beginning with c and containing only letters and digits). The mscid- prefix is added automatically.',
		displayOptions: {
			show: {
				...showOnlyForMediaAdd,
				mediaDestination: ['channelid'],
			},
		},
	},
	{
		displayName: 'Channel Path',
		name: 'mediaChannelPath',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'Main channel title/Sub channel title',
		description:
			'Path of the destination channel, with the channel titles separated by a slash. The mscpath- prefix is added automatically.',
		displayOptions: {
			show: {
				...showOnlyForMediaAdd,
				mediaDestination: ['channelpath'],
			},
		},
	},
	{
		displayName: 'Channel Reference',
		name: 'mediaChannelRef',
		type: 'string',
		required: true,
		default: '',
		placeholder: '12345',
		description:
			'External reference of the destination channel. The mscref- prefix is added automatically.',
		displayOptions: {
			show: {
				...showOnlyForMediaAdd,
				mediaDestination: ['channelreference'],
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFieldsMediaAdd',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: showOnlyForMediaAdd },
		options: [
			{
				displayName: 'Creation Date',
				name: 'mediaCreationDate',
				type: 'dateTime',
				default: '',
				description: 'The media creation date (recording date for videos)',
			},
			{
				displayName: 'End Publication Date',
				name: 'mediaEndPublicationDate',
				type: 'dateTime',
				default: '',
				description: 'The media end publication date',
			},
			{
				displayName: 'External Reference',
				name: 'mediaExternalReference',
				type: 'string',
				default: '',
			},
			{
			  displayName: 'Media Language',
			  name: 'mediaLanguage',
			  type: 'options',
			  options: languageOptions,
			  default: 'eng',
			  description: 'Select the media language'
			},
			{
				displayName: 'Published',
				name: 'mediaPublished',
				type: 'options',
				options: yesNoUndefinedOptions,
				default: 'undefined',
				description: 'Whether the media is set as published',
			},
			{
				displayName: 'Speaker Email',
				name: 'mediaSpeakerEmail',
				type: 'string',
				default: '',
				description: 'Speaker email (as a pipe-separated string)',
			},
			{
				displayName: 'Speaker ID',
				name: 'mediaSpeakerID',
				type: 'string',
				default: '',
				description: 'Speaker ID (as a pipe-separated string)',
			},
			{
				displayName: 'Speaker Name',
				name: 'mediaSpeakerName',
				type: 'string',
				default: '',
				description: 'Speaker names (as a pipe-separated string)',
			},
			{
				displayName: 'Unlisted',
				name: 'mediaUnlisted',
				type: 'options',
				options: yesNoUndefinedOptions,
				default: 'undefined',
				description: 'Whether the media is set as unlisted. Unlisted media are displayed only to users with permission to edit them.',
			},
		]
	},
];