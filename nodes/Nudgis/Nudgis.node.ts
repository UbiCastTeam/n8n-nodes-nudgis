import {NodeConnectionTypes, type INodeType, type INodeTypeDescription, type ILoadOptionsFunctions} from 'n8n-workflow';
import { annotationInformation } from './resources/annotation';
import { audiotrackInformation } from './resources/audiotrack';
import { userInformation } from './resources/user';
import { mediaInformation } from './resources/media';
import { subtitleInformation } from './resources/subtitle';
import { apiRequest } from './GenericFunctions';

export class Nudgis implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Nudgis by UbiCast',
		name: 'nudgis',
	    icon: { light: 'file:../../icons/nudgis.light.svg', dark: 'file:../../icons/nudgis.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with the Nudgis UbiCast API',
		defaults: {
			name: 'Nudgis by UbiCast',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'nudgisApi', required: true }],
		requestDefaults: {
			baseURL: '={{$credentials?.NudgisUrl}}',
			headers: {
				'api-key': '={{$credentials.apiKey}}',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Annotation',
						value: 'annotation',
					},
					{
						name: 'Audiotrack',
						value: 'audiotrack',
					},
					{
						name: 'Media',
						value: 'media',
					},
					{
						name: 'Subtitle',
						value: 'subtitle',
					},
					{
						name: 'User',
						value: 'user',
					},
				],
				default: 'user',
			},
			...annotationInformation,
			...audiotrackInformation,
			...mediaInformation,
			...userInformation,
			...subtitleInformation,
		],
	};

	methods = {
	 loadOptions: {
	 		async getCategories(this: ILoadOptionsFunctions) {
	 			const response = await apiRequest(
	 				this,
	 				'GET',
	 				'/api/v2/categories',
	 			);

	 			return response.data.map((item: [string, string]) => ({
	 				name: item[1],
	 				value: item[0],
	 			}));
	 		},
	 		async getAnnotationType(this: ILoadOptionsFunctions) {
	 			const response = await apiRequest(
	 				this,
	 				'GET',
	 				'/api/v2/annotations/types/list',
	 			);
	 			return response.types
/*	 			    .filter(
	 			        (item: { enable_social?: boolean; disabled?: boolean }) =>
	 			            item.editorial && !item.disabled
	 			    )*/
		 			.filter(
		 			    (item: {
		 			        editorial?: boolean;
		 			        enable_social?: boolean;
		 			        disabled?: boolean;
		 			        internal_type?: string;
		 			    }) =>
		 			        (item.editorial === true &&
		 			            !item.enable_social &&
		 			            !item.disabled &&
		 			            item.internal_type === '') ||
		 			        item.internal_type === 'chapter'
		 			)
	 			    .map((item: { label: string; slug: string }) => ({
	 			        name: item.label,
	 			        value: item.slug,
	 			    }));
	 		},
	 	},
	 }
}
