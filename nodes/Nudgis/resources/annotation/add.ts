import type { INodeProperties } from 'n8n-workflow';

const showOnlyForMediaAnnotation = {
	operation: ['addannotation'],
	resource: ['annotation'],
};

export const annotationAdd: INodeProperties[] = [
	{
		displayName: 'Media ID',
		name: 'MediaAnnotationId',
		type: 'string',
		default: '',
		required: true,
		description: 'The media object ID',
	    displayOptions: { show: showOnlyForMediaAnnotation },
	},
	{
		displayName: 'Annotation Type Name or ID',
		name: 'MediaAnnotationType',
		type: 'options',
		typeOptions: {
		      loadOptionsMethod: 'getAnnotationType',
		},
		default: '',
		required: true,
		description: 'Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>',
	    displayOptions: { show: showOnlyForMediaAnnotation },
	},
	{
		displayName: 'Annotation Time',
		name: 'MediaAnnotationTime',
		type: 'number',
		default: 0,
		required: true,
		typeOptions: {
			minValue: 0,
			maxValue: 14400000,
			numberPrecision: 0,
		},
		description: 'Annotation position in milliseconds',
	    displayOptions: { show: showOnlyForMediaAnnotation },
	},
	{
		displayName: 'Annotation Title',
		name: 'MediaAnnotationTitle',
		type: 'string',
		default: '',
		required: true,
	    displayOptions: { show: showOnlyForMediaAnnotation },
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFieldsMediaAddAnnotation',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: showOnlyForMediaAnnotation },
		options: [
			{
				displayName: 'Annotation Content',
				name: 'MediaAnnotationTitleContent',
				type: 'string',
				default: '',
				description: 'The annotation text content',
			},

		]
	},
];