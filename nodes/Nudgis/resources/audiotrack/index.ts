import type { IExecuteSingleFunctions, IHttpRequestOptions, INodeProperties } from 'n8n-workflow';
import { audiotrackAdd } from './add';
import { appendFilledFields, createFileFormData, toYesNo } from '../../GenericFunctions';

const showOnlyForAudiotrack = {
	resource: ['audiotrack'],
};

export const audiotrackInformation: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForAudiotrack,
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
						preSend: [preSendMediaAddAudioTrack],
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

async function preSendMediaAddAudioTrack(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
) {
	const formData = await createFileFormData(
		this,
		this.getNodeParameter('mediaAudioTrackFile') as string,
	);
	const additionalFields = this.getNodeParameter('additionalFieldsMediaAudioTrack', {}) as {
		mediaAudioTrackDescription?: boolean;
	};

	appendFilledFields(formData, {
		oid: this.getNodeParameter('mediaAudioTrackId', '') as string,
		title: this.getNodeParameter('mediaAudioTrackTitle', '') as string,
		language: this.getNodeParameter('mediaAudioTrackLanguage', '') as string,
		contains_description: toYesNo(additionalFields.mediaAudioTrackDescription),
	});

	requestOptions.body = formData;
	return requestOptions;
}
