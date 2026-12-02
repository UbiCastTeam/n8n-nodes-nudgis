import type { IExecuteSingleFunctions, IHttpRequestOptions, INodeProperties } from 'n8n-workflow';
import { subtitleAdd } from './add';
import { subtitleGet } from './get';
import { appendFilledFields, createFileFormData, toYesNo } from '../../GenericFunctions';

const showOnlyForSubtitle = {
	resource: ['subtitle'],
};

export const subtitleInformation: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForSubtitle,
		},
		options: [
			{
				name: 'Get Subtitle URL',
				value: 'getsubtitleurl',
				action: 'Get subtitle url',
				description: 'Get a subtitle download URL',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v2/subtitles/',
						qs: {
							oid: '={{ $parameter.mediaDownloadId }}',
						},
					},
					output: {
						postReceive: [
							{
								type: 'rootProperty',
								properties: {
									property: 'subtitles',
								},
							},
							{
								type: 'filter',
								properties: {
									pass: '={{ $parameter.subtitleLanguage === "all" || $responseItem.language === $parameter.subtitleLanguage }}',
								},
							},
							{
								type: 'setKeyValue',
								properties: {
									language: '={{ $responseItem.language }}',
									file: '={{ $responseItem.file }}',
								},
							},
						],
					},
				},
			},
			{
				name: 'Upload Subtitle',
				value: 'uploadsubtitle',
				action: 'Upload subtitle',
				description: 'Upload a subtitle file to a media',
				routing: {
					request: {
						method: 'POST',
						url: '/api/v2/subtitles/add/',
						headers: {
							'Content-Type': 'multipart/form-data',
						},
					},
					send: {
						preSend: [preSendMediaAddSubtitle],
					},
				},
			},
		],
		default: 'uploadsubtitle',
	},
	...subtitleAdd,
	...subtitleGet,
];

/*
Callbacks for FormData
https://github.com/n8n-io/n8n/issues/17823
*/

async function preSendMediaAddSubtitle(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
) {
	const formData = await createFileFormData(
		this,
		this.getNodeParameter('mediaSubtitleFile') as string,
	);
	const additionalFields = this.getNodeParameter('additionalFieldsMediaSubtitle', {}) as {
		mediaSubtitleValidated?: boolean;
	};

	appendFilledFields(formData, {
		oid: this.getNodeParameter('mediaSubtitleId', '') as string,
		title: this.getNodeParameter('mediaSubtitleTitle', '') as string,
		lang: this.getNodeParameter('mediaSubtitleLanguage', '') as string,
		validated: toYesNo(additionalFields.mediaSubtitleValidated),
	});

	requestOptions.body = formData;
	return requestOptions;
}
