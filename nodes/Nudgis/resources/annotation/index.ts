import type { INodeProperties } from 'n8n-workflow';
import { annotationAdd } from './add';

const showOnlyForAnnotation = {
	resource: ['annotation'],
};

export const annotationInformation: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForAnnotation,
		},
		options: [
			{
				name: 'Add Annotation',
				value: 'addannotation',
				action: 'Add annotation',
				description: 'Add an editorial annotation to a media',
				routing: {
					request: {
						method: 'POST',
						url: '/api/v2/annotations/post/',
						body: {
							oid: '={{ $parameter.MediaAnnotationId }}',
							type_slug: '={{ $parameter.MediaAnnotationType }}',
							time: '={{ $parameter.MediaAnnotationTime }}',
							title: '={{ $parameter.MediaAnnotationTitle }}',
							content: '={{ $parameter.additionalFieldsMediaAddAnnotation.MediaAnnotationTitleContent || undefined }}',
						},
						headers: {
							'Content-Type': 'multipart/form-data',
						},
					},
				},
			},
		],
		default: 'addannotation',
	},
	...annotationAdd,
];
