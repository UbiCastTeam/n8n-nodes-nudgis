import type { IExecuteSingleFunctions, IHttpRequestOptions, INodeProperties } from 'n8n-workflow';
import { mediaAdd } from './add';
import { mediaDelete } from './delete';
import { mediaDownload } from './download';
import { mediaEdit } from './edit';
import { mediaGet } from './get';
import { mediaSearch } from './search';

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
				name: 'Get Media URL',
				value: 'getmediaurl',
				action: 'Get media url',
				description: 'Get a media download URL',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v2/download/',
						qs: {
							formats: '={{$parameter.mediaFormat.join(",")}}',
							oid: '={{$parameter.mediaDownloadId}}',
							quality: '={{$parameter.mediaQuality}}',
							redirect: 'no',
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
							channel: `={{
							  $parameter.additionalFieldsMediaEdit.mediaEditChannelOID ||
							  $parameter.additionalFieldsMediaEdit.mediaEditChannelPath ||
							  $parameter.additionalFieldsMediaEdit.mediaEditChannelRef ||
							  $parameter.additionalFieldsMediaEdit.mediaEditChannelSpeaker ||
							  undefined
							}}`,
							channel_create: 'yes',
							creation: '={{ $parameter.additionalFieldsMediaEdit.mediaEditCreationDate }}',
							end_publication_date: '={{ $parameter.additionalFieldsMediaEdit.mediaEditEndPublicationDate }}',
							external_reference: '={{$parameter.mediaEditExternalReference  || undefined }}',
							language: '={{ $parameter.additionalFieldsMediaEdit.mediaEditLanguage || undefined}}',
							title: '={{ $parameter.mediaEditTitle  || undefined}}',
							unlisted: '={{ $parameter.additionalFieldsMediaEdit.mediaEditUnlisted  === "true" ? "yes" : $parameter.additionalFieldsMediaEdit.mediaEditUnlisted  === "false" ? "no" : undefined }}',
							validated: '={{ $parameter.additionalFieldsMediaEdit.mediaEditPublished  === "true" ? "yes" : $parameter.additionalFieldsMediaEdit.mediaEditPublished  === "false" ? "no" : undefined }}',
							speaker: '={{ $parameter.additionalFieldsMediaEdit.mediaEditSpeakerName || undefined }}',
							speaker_email: '={{ $parameter.additionalFieldsMediaEdit.mediaEditSpeakerEmail || undefined }}',
							speaker_id: '={{ $parameter.additionalFieldsMediaEdit.mediaEditSpeakerID || undefined }}',
						},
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
							exact: '={{$parameter.mediaExact}}',
							fields: '={{$parameter.mediaFields.join("_")}}',
							content: '={{$parameter.mediaType.join("")}}',
						},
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
	...mediaSearch,
];

/*
Callbacks for FormData
https://github.com/n8n-io/n8n/issues/17823
*/

async function preSendMediaAdd( this: IExecuteSingleFunctions, requestOptions: IHttpRequestOptions ): Promise<IHttpRequestOptions> {

	const item = this.getInputData();
	const binaryInputField = this.getNodeParameter('mediaFile', 0) as string;
    const binaryData = item.binary?.[binaryInputField];
	const fileBuffer = await this.helpers.getBinaryDataBuffer(binaryInputField);


	const mediaTitle = this.getNodeParameter('mediaTitle', 0) as string;

	const mediaDescription = this.getNodeParameter('mediaDescription', 0) as string;

	const mediaCategories = this.getNodeParameter('mediaCategories', 0) as string[];

	const mediaChannelID = this.getNodeParameter('additionalFieldsMediaAdd.mediaChannelID', 0) as string;

	const mediaChannelPath = this.getNodeParameter('additionalFieldsMediaAdd.mediaChannelPath', 0) as string;

	const mediaChannelRef = this.getNodeParameter('additionalFieldsMediaAdd.mediaChannelRef', 0) as string;

	const mediaCreationDate = this.getNodeParameter('additionalFieldsMediaAdd.mediaCreationDate', 0) as string;

	const mediaEndPublicationDate = this.getNodeParameter('additionalFieldsMediaAdd.mediaEndPublicationDate',0) as string;

	const mediaExternalReference = this.getNodeParameter('additionalFieldsMediaAdd.mediaExternalReference',0) as string;

	const mediaLanguage = this.getNodeParameter('additionalFieldsMediaAdd.mediaLanguage', 0) as string;

	const mediaPublished = this.getNodeParameter('additionalFieldsMediaAdd.mediaPublished',0) as string;

	const mediaSpeakerEmail = this.getNodeParameter('additionalFieldsMediaAdd.mediaSpeakerEmail', 0) as string;

	const mediaSpeakerName = this.getNodeParameter('additionalFieldsMediaAdd.mediaSpeakerName', 0) as string;

	const mediaSpeakerID = this.getNodeParameter('additionalFieldsMediaAdd.mediaSpeakerID', 0) as string;

	const mediaUnlisted = this.getNodeParameter('additionalFieldsMediaAdd.mediaUnlisted',0) as string;

	const formData = new FormData();

	if (!binaryData) {
		throw new Error('binaryData is undefined');
    }

	formData.append(
		'file',
		new Blob([fileBuffer], {
			type: binaryData.mimeType || 'application/octet-stream',
		}),
		binaryData.fileName || 'file'
	);

	if (mediaTitle) {
		formData.append('title', mediaTitle);
	}

	if (mediaDescription) {
		formData.append('description', mediaDescription);
	}

	if (mediaCategories && mediaCategories.length > 0) {
	    formData.append('categories', mediaCategories.join('\n'));
	}

	if (mediaChannelID) {
		formData.append('channel', mediaChannelID);
	}

	if (mediaChannelPath) {
		formData.append('channel', mediaChannelPath);
	}

	if (mediaChannelRef) {
		formData.append('channel', mediaChannelRef);
	}

	if (mediaCreationDate) {
		formData.append('creation', mediaCreationDate);
	}

	if (mediaEndPublicationDate) {
	    formData.append('end_publication_date', mediaEndPublicationDate);
	}

	if (mediaExternalReference) {
	    formData.append('external_reference', mediaExternalReference);
	}

	if (mediaLanguage) {
		formData.append('language', mediaLanguage);
	}

	if (mediaPublished !== 'undefined') {
	    formData.append('validated', mediaPublished === 'true' ? 'yes' : 'no');
	}

	if (mediaSpeakerEmail) {
		formData.append('speaker_email', mediaSpeakerEmail);
	}

	if (mediaSpeakerName) {
		formData.append('speaker_name', mediaSpeakerName);
	}

	if (mediaSpeakerID) {
		formData.append('speaker_id', mediaSpeakerID);
	}

	if (mediaUnlisted !== 'undefined') {
	    formData.append('unlisted', mediaUnlisted === 'true' ? 'yes' : 'no');
	}

	requestOptions.body = formData;
	return requestOptions;
}