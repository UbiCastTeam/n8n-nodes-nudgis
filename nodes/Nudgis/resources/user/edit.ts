import type { INodeProperties } from 'n8n-workflow';

const showOnlyForUserEdit = {
	operation: ['edituser'],
	resource: ['user'],
};

export const userEdit: INodeProperties[] = [
	{
		displayName: 'User Email',
		name: 'userEditEmail',
		type: 'string',
		default: '',
		description: 'Email of the user to edit',
		displayOptions: { show: showOnlyForUserEdit },
		hint: 'Enter a valid user email',
		required: true,
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: showOnlyForUserEdit },
		options: [
			{
				displayName: 'User Company',
				name: 'userEditCompany',
				type: 'string',
				default: '',
			},
			{
				displayName: 'User Country',
				name: 'userEditCountry',
				type: 'string',
				default: '',
			},
			{
				displayName: 'User Email',
				name: 'userEditEmail',
				type: 'string',
				default: '',
			},
			{
				displayName: 'User First Name',
				name: 'userEditFirstName',
				type: 'string',
				default: '',
			},
			{
				displayName: 'User Last Name',
				name: 'userEditLastName',
				type: 'string',
				default: '',
			},
			{
				displayName: 'User Login',
				name: 'userEditUserLogin',
				type: 'string',
				default: '',
			},
			{
				displayName: 'User Password',
				name: 'userEditPassword',
				type: 'string',
				typeOptions: {
					password: true,
				},
				default: '',
			},
			{
				displayName: 'User Position',
				name: 'userEditPosition',
				type: 'string',
				default: '',
			},
			{
				displayName: 'User Speaker ID',
				name: 'userEditSpeakerID',
				type: 'string',
				default: '',
			},
			{
				displayName: 'User Storage Quota (GB)',
				name: 'userEditStorageQuota',
				type: 'number',
				default: '',
				description: 'Storage quota in GB. Leave empty to avoid changing it.',
			},
		],
	},
];
