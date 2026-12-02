import {
	IExecuteFunctions,
	ILoadOptionsFunctions,
	IHttpRequestOptions,
} from 'n8n-workflow';

type RequestContext = IExecuteFunctions | ILoadOptionsFunctions;

export async function apiRequest(
	context: RequestContext,
	method: IHttpRequestOptions['method'],
	path: string,
	options: Partial<IHttpRequestOptions> = {},
) {
	const credentials = await context.getCredentials('nudgisApi');

	return context.helpers.httpRequestWithAuthentication.call(
		context,
		'nudgisApi',
		{
			method,
			url: `${credentials.NudgisUrl}${path}`,
			...options,
		},
	);
}