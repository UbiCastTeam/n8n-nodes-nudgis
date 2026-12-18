import type {
	IDataObject,
	IExecuteSingleFunctions,
	IHttpRequestOptions,
	INodeProperties,
} from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';
import { mediaAdd } from './add';
import { mediaDelete } from './delete';
import { mediaDownload } from './download';
import { mediaEdit } from './edit';
import { mediaGet } from './get';
import { mediaMove } from './move';
import { mediaSearch } from './search';
import {
	appendFilledFields,
	channelIdentifier,
	createFileFormData,
	toNudgisDate,
	toYesNo,
} from '../../GenericFunctions';

const showOnlyForMedias = {
	resource: ['media'],
};

export const mediaInformation: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForMedias,
		},
		options: [
			{
				name: 'Upload Media',
				value: 'uploadmedia',
				action: 'Upload media',
				description: 'Upload a media to Nudgis',
				routing: {
					request: {
						method: 'POST',
						url: '/api/v2/medias/add/',
						headers: {
							'Content-Type': 'multipart/form-data',
						},
					},
					send: {
						preSend: [ preSendMediaAdd ],
					},
				},
			},
			{
				name: 'Get Media',
				value: 'getmedia',
				action: 'Get media',
				description: 'Get a media information',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v2/medias/get/',
						qs: {
							oid: '={{$parameter.mediaId}}',
						},
					},
				},
			},
			{
				name: 'Get Media URL',
				value: 'getmediaurl',
				action: 'Get media url',
				description: 'Get a media download URL',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v2/download/',
						qs: {
							formats: '={{$parameter.mediaFormat}}',
							oid: '={{$parameter.mediaDownloadId}}',
							quality: '={{$parameter.mediaQuality}}',
							redirect: 'no',
						},
					},
				},
			},
			{
				name: 'Search Media',
				value: 'searchmedia',
				action: 'Search media',
				description: 'Search for medias within Nudgis',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v2/search/',
						qs: {
							search: '={{$parameter.mediaKeyword}}',
							exact: '={{$parameter.mediaExact ? "yes" : "no"}}',
							fields: '={{$parameter.mediaFields.join("_") || undefined}}',
							content: '={{$parameter.mediaType.join("")}}',
						},
					},
				},
			},
			{
				name: 'Edit Media',
				value: 'editmedia',
				action: 'Edit media',
				description: 'Edit a media information',
				routing: {
					request: {
						method: 'POST',
						url: '/api/v2/medias/edit/',
						headers: {
							'Content-Type': 'multipart/form-data',
						},
						body: {
							description: '={{$parameter.mediaEditDescription  || undefined }}',
							oid: '={{$parameter.mediaEditId}}',
							categories: '={{ $parameter.mediaCategories.length > 0 ? $parameter.mediaCategories.join("\\n") : undefined }}',
							external_ref:
								'={{ $parameter.additionalFieldsMediaEdit.mediaEditExternalReference || undefined }}',
							language: '={{ $parameter.additionalFieldsMediaEdit.mediaEditLanguage || undefined}}',
							title: '={{ $parameter.mediaEditTitle  || undefined}}',
							speaker: '={{ $parameter.additionalFieldsMediaEdit.mediaEditSpeakerName || undefined }}',
							speaker_email: '={{ $parameter.additionalFieldsMediaEdit.mediaEditSpeakerEmail || undefined }}',
							speaker_id: '={{ $parameter.additionalFieldsMediaEdit.mediaEditSpeakerID || undefined }}',
						},
					},
					send: {
						preSend: [preSendMediaEdit],
					},
				},
			},
			{
				name: 'Move Media',
				value: 'movemedia',
				action: 'Move media',
				description: 'Move a media to another channel',
				routing: {
					request: {
						method: 'POST',
						url: '/api/v2/medias/edit/',
						headers: {
							'Content-Type': 'multipart/form-data',
						},
						body: {
							oid: '={{$parameter.mediaMoveId}}',
							channel_create: 'yes',
						},
					},
					send: {
						preSend: [preSendMediaMove],
					},
				},
			},
			{
				name: 'Delete Media',
				value: 'deletemedia',
				action: 'Delete media',
				description: 'Delete a media from Nudgis',
				routing: {
					request: {
						method: 'POST',
						url: '/api/v2/medias/delete/',
						body: {
							force: "={{$parameter.mediaDeleteForce ? 'yes' : 'no'}}",
							oid: '={{$parameter.mediaDeleteId}}',
						},
						headers: {
							'Content-Type': 'multipart/form-data',
						},
					},
				},
			},
		],
		default: 'uploadmedia',
	},
	...mediaAdd,
	...mediaDelete,
	...mediaDownload,
	...mediaEdit,
	...mediaGet,
	...mediaMove,
	...mediaSearch,
];

/*
Callbacks for FormData
https://github.com/n8n-io/n8n/issues/17823
*/

async function preSendMediaAdd(this: IExecuteSingleFunctions, requestOptions: IHttpRequestOptions) {
	const formData = await createFileFormData(this, this.getNodeParameter('mediaFile') as string);
	const categories = this.getNodeParameter('mediaCategories', []) as string[];
	const additionalFields = this.getNodeParameter('additionalFieldsMediaAdd', {}) as Record<
		string,
		string
	>;

	const destination = this.getNodeParameter('mediaDestination', 'defaultchannel') as string;
	const channel = channelIdentifier(
		this.getNodeParameter('mediaChannelID', '') as string,
		this.getNodeParameter('mediaChannelPath', '') as string,
		this.getNodeParameter('mediaChannelRef', '') as string,
		destination === 'speakerchannel',
	);
	if (!channel && destination !== 'defaultchannel') {
		throw new NodeOperationError(this.getNode(), 'No destination channel given');
	}

	appendFilledFields(formData, {
		title: this.getNodeParameter('mediaTitle', '') as string,
		description: this.getNodeParameter('mediaDescription', '') as string,
		categories: categories.join('\n'),
		channel,
		creation: toNudgisDate(additionalFields.mediaCreationDate),
		end_publication_date: toNudgisDate(additionalFields.mediaEndPublicationDate),
		external_ref: additionalFields.mediaExternalReference,
		language: additionalFields.mediaLanguage,
		speaker_email: additionalFields.mediaSpeakerEmail,
		speaker_id: additionalFields.mediaSpeakerID,
		speaker_name: additionalFields.mediaSpeakerName,
		unlisted: toYesNo(additionalFields.mediaUnlisted),
		validated: toYesNo(additionalFields.mediaPublished),
	});

	requestOptions.body = formData;
	return requestOptions;
}

async function preSendMediaEdit(this: IExecuteSingleFunctions, requestOptions: IHttpRequestOptions) {
	const body = requestOptions.body as IDataObject;
	const additionalFields = this.getNodeParameter('additionalFieldsMediaEdit', {}) as Record<
		string,
		string
	>;

	const computedFields = {
		creation: toNudgisDate(additionalFields.mediaEditCreationDate),
		end_publication_date: toNudgisDate(additionalFields.mediaEditEndPublicationDate),
		unlisted: toYesNo(additionalFields.mediaEditUnlisted),
		validated: toYesNo(additionalFields.mediaEditPublished),
	};
	for (const [fieldName, value] of Object.entries(computedFields)) {
		if (value !== undefined) {
			body[fieldName] = value;
		}
	}

	return requestOptions;
}

async function preSendMediaMove(this: IExecuteSingleFunctions, requestOptions: IHttpRequestOptions) {
	const body = requestOptions.body as IDataObject;

	const channel = channelIdentifier(
		this.getNodeParameter('mediaMoveChannelID', '') as string,
		this.getNodeParameter('mediaMoveChannelPath', '') as string,
		this.getNodeParameter('mediaMoveChannelRef', '') as string,
		this.getNodeParameter('mediaMoveDestination') === 'speakerchannel',
	);
	if (!channel) {
		throw new NodeOperationError(this.getNode(), 'No destination channel given');
	}
	body.channel = channel;

	return requestOptions;
}
