import type { IExecuteSingleFunctions, IHttpRequestOptions, INodeProperties } from 'n8n-workflow';
import { subtitleAdd } from './add';
import { subtitleGet } from './get';

const showOnlyForsubtitle = {
	resource: ['subtitle'],
};

	export const subtitleInformation: INodeProperties[] = [
		{
			displayName: 'Operation',
			name: 'operation',
			type: 'options',
			noDataExpression: true,
			displayOptions: {
				show: showOnlyForsubtitle,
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
								pass: '={{ $parameter.SubtitleLanguage === "all" || $responseItem.language === $parameter.SubtitleLanguage }}',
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
						preSend: [ preSendMediaAddSubtitle ],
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

async function preSendMediaAddSubtitle( this: IExecuteSingleFunctions, requestOptions: IHttpRequestOptions ): Promise<IHttpRequestOptions> {

	const item = this.getInputData();
	const binaryInputField = this.getNodeParameter('mediaSubtileFile', 0) as string;
    const binaryData = item.binary?.[binaryInputField];
	const fileBuffer = await this.helpers.getBinaryDataBuffer(binaryInputField);


	const mediaSubtileId = this.getNodeParameter('mediaSubtileId', 0) as string;

	const mediaSubtileTitle = this.getNodeParameter('mediaSubtileTitle', 0) as string;

	const mediaSubtileLanguage = this.getNodeParameter('mediaSubtileLanguage', 0) as string;

    const mediaSubtileValidated = this.getNodeParameter('additionalFieldsMediaSubtitle.mediaSubtileValidated', 0) as string;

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

	if (mediaSubtileId) {
		formData.append('oid', mediaSubtileId);
	}

	if (mediaSubtileTitle) {
		formData.append('title', mediaSubtileTitle);
	}

	if (mediaSubtileLanguage) {
		formData.append('lang', mediaSubtileLanguage);
	}

	if (mediaSubtileValidated !== undefined && mediaSubtileValidated !== null) {
		formData.append('validated', mediaSubtileValidated ? 'yes' : 'no');
	}

	requestOptions.body = formData;
	return requestOptions;
}
