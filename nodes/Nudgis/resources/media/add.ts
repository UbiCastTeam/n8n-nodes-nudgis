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
		displayName: 'Additional Fields',
		name: 'additionalFieldsMediaAdd',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: showOnlyForMediaAdd },
		options: [
			{
				displayName: 'Channel Parent ID',
				name: 'mediaChannelID',
				type: 'string',
				default: '',
				placeholder: 'c1251427e17b7o2plfg',
				description:
					'Unique identifier of the parent channel (20 characters beginning with c and containing only letters and digits). The mscid- prefix is added automatically.',
			},
			{
				displayName: 'Channel Parent Path',
				name: 'mediaChannelPath',
				type: 'string',
				default: '',
				placeholder: 'Main channel title/Sub channel title',
				description:
					'Path of the parent channel, with the channel titles separated by a slash. The mscpath- prefix is added automatically.',
			},
			{
				displayName: 'Channel Parent Reference',
				name: 'mediaChannelRef',
				type: 'string',
				default: '',
				placeholder: '12345',
				description:
					'External reference of the parent channel. The mscref- prefix is added automatically.',
			},
			{
				displayName: 'Channel Parent Speaker',
				name: 'mediaChannelSpeaker',
				type: 'boolean',
				default: false,
				description:
					'Whether to put the media in the personal channel of the speaker given in Speaker Email or Speaker ID. Ignored when another channel field is filled.',
			},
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