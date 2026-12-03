import type { INodeProperties } from 'n8n-workflow';
import { languageOptions, yesNoUndefinedOptions } from '../../GenericFunctions';

const showOnlyForMediaEdit = {
	operation: ['editmedia'],
	resource: ['media'],
};

export const mediaEdit: INodeProperties[] = [
	{
		displayName: 'Media ID',
		name: 'mediaEditId',
		type: 'string',
		required: true,
		hint: 'Enter a media ID like v123456789abcdefghij',
		placeholder: 'v123456789abcdefghij',
		displayOptions: { show: showOnlyForMediaEdit },
		default: '',
		description: "The media's ID to edit",
	},
	{
		displayName: 'Media Title',
		name: 'mediaEditTitle',
		type: 'string',
		displayOptions: { show: showOnlyForMediaEdit },
		default: '',
		description: "The media's title",
	},
	{
		displayName: 'Media Description',
		name: 'mediaEditDescription',
		type: 'string',
		typeOptions: {
			rows: 4,
		},
		displayOptions: { show: showOnlyForMediaEdit },
		default: '',
	},
	{
		displayName: 'Category Names or ID',
		name: 'mediaCategories',
		type: 'multiOptions',
		displayOptions: { show: showOnlyForMediaEdit },
		typeOptions: {
		      loadOptionsMethod: 'getCategories',
		},
		default: [],
		description: 'Categories from Nudgis. Choose from the list, or specify IDs using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFieldsMediaEdit',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: showOnlyForMediaEdit },
		options: [
			{
				displayName: 'Channel Parent ID',
				name: 'mediaEditChannelID',
				type: 'string',
				default: '',
				placeholder: 'c1251427e17b7o2plfg',
				description:
					'Unique identifier of the parent channel (20 characters beginning with c and containing only letters and digits). The mscid- prefix is added automatically.',
			},
			{
				displayName: 'Channel Parent Path',
				name: 'mediaEditChannelPath',
				type: 'string',
				default: '',
				placeholder: 'Main channel title/Sub channel title',
				description:
					'Path of the parent channel, with the channel titles separated by a slash. The mscpath- prefix is added automatically.',
			},
			{
				displayName: 'Channel Parent Reference',
				name: 'mediaEditChannelRef',
				type: 'string',
				default: '',
				placeholder: '12345',
				description:
					'External reference of the parent channel. The mscref- prefix is added automatically.',
			},
			{
				displayName: 'Creation Date',
				name: 'mediaEditCreationDate',
				type: 'dateTime',
				default: '',
				description: 'The media creation date (recording date for videos)',
			},
			{
				displayName: 'End Publication Date',
				name: 'mediaEditEndPublicationDate',
				type: 'dateTime',
				default: '',
				description: 'The media end publication date',
			},
			{
				displayName: 'External Reference',
				name: 'mediaEditExternalReference',
				type: 'string',
				default: '',
			},
			{
			  displayName: 'Media Language',
			  name: 'mediaEditLanguage',
			  type: 'options',
			  options: languageOptions,
			  default: 'eng',
			  description: 'Select the media language'
			},
			{
				displayName: 'Published',
				name: 'mediaEditPublished',
				type: 'options',
				options: yesNoUndefinedOptions,
				default: 'undefined',
				description: 'Whether the media is set as published',
			},
			{
				displayName: 'Speaker Email',
				name: 'mediaEditSpeakerEmail',
				type: 'string',
				default: '',
				description: 'Speaker email (as a pipe-separated string)',
			},
			{
				displayName: 'Speaker ID',
				name: 'mediaEditSpeakerID',
				type: 'string',
				default: '',
				description: 'Speaker ID (as a pipe-separated string)',
			},
			{
				displayName: 'Speaker Name',
				name: 'mediaEditSpeakerName',
				type: 'string',
				default: '',
				description: 'Speaker names (as a pipe-separated string)',
			},
			{
				displayName: 'Unlisted',
				name: 'mediaEditUnlisted',
				type: 'options',
				options: yesNoUndefinedOptions,
				default: 'undefined',
				description: 'Whether the media is set as unlisted. Unlisted media are displayed only to users with permission to edit them.',
			},
		]
	},
];
