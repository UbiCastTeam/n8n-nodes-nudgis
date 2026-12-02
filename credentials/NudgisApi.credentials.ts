import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class NudgisApi implements ICredentialType {
	name = 'nudgisApi';

	displayName = 'Nudgis API';

	documentationUrl = 'https://github.com/UbiCastTeam/n8n-nodes-nudgis/#credentials';

	icon: Icon = {
		light: 'file:../icons/nudgis.light.svg',
		dark: 'file:../icons/nudgis.dark.svg',
	};

	properties: INodeProperties[] = [
		{
			displayName: 'Nudgis API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
		},
		{
			displayName: 'Nudgis URL',
			name: 'NudgisUrl',
			type: 'string',
			placeholder: 'e.g. https://nudgis.ubicast.tv',
			required: true,
			default: '',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'api-key': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.NudgisUrl}}',
			url: '/api/v2/',
			method: 'GET',
		},
	};
}
