import type {
	IExecuteFunctions,
	IExecuteSingleFunctions,
	IHttpRequestOptions,
	ILoadOptionsFunctions,
	INodeExecutionData,
	INodePropertyOptions,
} from 'n8n-workflow';

type RequestContext = IExecuteFunctions | ILoadOptionsFunctions;

export const languageOptions: INodePropertyOptions[] = [
	{ name: 'Arabic', value: 'ara' },
	{ name: 'Bulgarian', value: 'bul' },
	{ name: 'Catalan', value: 'cat' },
	{ name: 'Chinese', value: 'chi' },
	{ name: 'Croatian', value: 'hrv' },
	{ name: 'Czech', value: 'cze' },
	{ name: 'Danish', value: 'dan' },
	{ name: 'Dutch', value: 'dut' },
	{ name: 'English', value: 'eng' },
	{ name: 'Finnish', value: 'fin' },
	{ name: 'French', value: 'fre' },
	{ name: 'German', value: 'ger' },
	{ name: 'Greek', value: 'gre' },
	{ name: 'Hindi', value: 'hin' },
	{ name: 'Hungarian', value: 'hun' },
	{ name: 'Italian', value: 'ita' },
	{ name: 'Japanese', value: 'jpn' },
	{ name: 'Korean', value: 'kor' },
	{ name: 'Latvian', value: 'lav' },
	{ name: 'Lithuanian', value: 'lit' },
	{ name: 'Malay', value: 'may' },
	{ name: 'Polish', value: 'pol' },
	{ name: 'Portuguese', value: 'por' },
	{ name: 'Romanian', value: 'rum' },
	{ name: 'Russian', value: 'rus' },
	{ name: 'Slovak', value: 'slo' },
	{ name: 'Slovenian', value: 'slv' },
	{ name: 'Spanish', value: 'spa' },
	{ name: 'Swedish', value: 'swe' },
];

export const yesNoUndefinedOptions: INodePropertyOptions[] = [
	{ name: 'Undefined', value: 'undefined' },
	{ name: 'Yes', value: 'true' },
	{ name: 'No', value: 'false' },
];

export async function apiRequest(
	context: RequestContext,
	method: IHttpRequestOptions['method'],
	path: string,
	options: Partial<IHttpRequestOptions> = {},
) {
	const credentials = await context.getCredentials('nudgisApi');

	return context.helpers.httpRequestWithAuthentication.call(context, 'nudgisApi', {
		method,
		baseURL: credentials.nudgisUrl as string,
		url: path,
		...options,
	});
}

export async function createFileFormData(
	context: IExecuteSingleFunctions,
	binaryPropertyName: string,
): Promise<FormData> {
	const binaryData = context.helpers.assertBinaryData(binaryPropertyName);
	const fileBuffer = await context.helpers.getBinaryDataBuffer(binaryPropertyName);

	const formData = new FormData();
	formData.append(
		'file',
		new Blob([fileBuffer], { type: binaryData.mimeType || 'application/octet-stream' }),
		binaryData.fileName || 'file',
	);
	return formData;
}

export function appendFilledFields(formData: FormData, fields: Record<string, string | undefined>) {
	for (const [fieldName, value] of Object.entries(fields)) {
		if (value) {
			formData.append(fieldName, value);
		}
	}
}

function withChannelPrefix(prefix: string, channel: string | undefined) {
	if (!channel) {
		return undefined;
	}
	return channel.startsWith(prefix) ? channel : prefix + channel;
}

export function channelIdentifier(id?: string, path?: string, reference?: string) {
	return (
		withChannelPrefix('mscid-', id) ||
		withChannelPrefix('mscpath-', path) ||
		withChannelPrefix('mscref-', reference)
	);
}

export function toYesNo(value: boolean | string | undefined) {
	if (value === true || value === 'true') {
		return 'yes';
	}
	if (value === false || value === 'false') {
		return 'no';
	}
	return undefined;
}

/*
Nudgis expects dates as "YYYY-MM-DD HH:MM:SS" or as ISO 8601 with a time zone.
The n8n date picker gives "YYYY-MM-DDTHH:MM:SS" without a time zone.
*/
const dateWithoutTimeZone = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2}:\d{2})(\.\d+)?$/;

export function toNudgisDate(date: string | undefined) {
	return date ? String(date).replace(dateWithoutTimeZone, '$1 $2') : date;
}

export async function removeApiKey(this: IExecuteSingleFunctions, items: INodeExecutionData[]) {
	for (const item of items) {
		delete item.json.api_key;
	}
	return items;
}
