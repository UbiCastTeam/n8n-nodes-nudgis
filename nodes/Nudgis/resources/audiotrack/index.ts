import type { IExecuteSingleFunctions, IHttpRequestOptions, INodeProperties } from 'n8n-workflow';
import { audiotrackAdd } from './add';

const showOnlyForaudiotrack = {
	resource: ['audiotrack'],
};

export const audiotrackInformation: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForaudiotrack,
		},
		options: [
			{
				name: 'Upload Audio Track',
				value: 'uploadaudiotrack',
				action: 'Upload audio track',
				description: 'Upload an audio track file to a media',
				routing: {
					request: {
						method: 'POST',
						url: '/api/v2/medias/audio/tracks/add/',
						headers: {
							'Content-Type': 'multipart/form-data',
						},
					},
					send: {
						preSend: [ preSendMediaAddAudioTrack ],
					},
				},
			},
		],
		default: 'uploadaudiotrack',
	},
	...audiotrackAdd,
];

/*
Callbacks for FormData
https://github.com/n8n-io/n8n/issues/17823
*/

async function preSendMediaAddAudioTrack( this: IExecuteSingleFunctions, requestOptions: IHttpRequestOptions ): Promise<IHttpRequestOptions> {

	const item = this.getInputData();
	const binaryInputField = this.getNodeParameter('mediaAudioTrackFile', 0) as string;
    const binaryData = item.binary?.[binaryInputField];
	const fileBuffer = await this.helpers.getBinaryDataBuffer(binaryInputField);


	const mediaAudioTrackId = this.getNodeParameter('mediaAudioTrackId', 0) as string;

	const mediaAudioTrackTitle = this.getNodeParameter('mediaAudioTrackTitle', 0) as string;

	const mediaAudioTrackLanguage = this.getNodeParameter('mediaAudioTrackLanguage', 0) as string;

    const mediaAudioTrackDescription = this.getNodeParameter('additionalFieldsMediaAudioTrack.mediaAudioTrackDescription', 0) as string;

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

	if (mediaAudioTrackId) {
		formData.append('oid', mediaAudioTrackId);
	}

	if (mediaAudioTrackTitle) {
		formData.append('title', mediaAudioTrackTitle);
	}

	if (mediaAudioTrackLanguage) {
		formData.append('language', mediaAudioTrackLanguage);
	}

	if (mediaAudioTrackDescription !== undefined && mediaAudioTrackDescription !== null) {
		formData.append('contains_description', mediaAudioTrackDescription ? 'yes' : 'no');
	}

	requestOptions.body = formData;
	return requestOptions;
}