import type { INodeProperties } from 'n8n-workflow';
import { userAdd } from './add';
import { userEdit } from './edit';
import { userGet } from './get';

const showOnlyForUsers = {
	resource: ['user'],
};

export const userInformation: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForUsers,
		},
		options: [
			{
				name: 'Add User',
				value: 'adduser',
				action: 'Add user',
				description: 'Add a user to Nudgis',
				routing: {
					request: {
						method: 'POST',
						url: '/api/v2/users/add/',
						body: {
							email: '={{$parameter.userEmail}}',
							first_name: '={{$parameter.firstName}}',
							last_name: '={{$parameter.lastName}}',
						},
						headers: {
							'Content-Type': 'multipart/form-data',
						},
					},
				},
			},
			{
				name: 'Edit User',
				value: 'edituser',
				action: 'Edit user',
				description: 'Edit a user information',
				routing: {
					request: {
						method: 'POST',
						url: '/api/v2/users/edit/',
						body: {
							email: '={{ $parameter.userEditEmail || undefined }}',
							company: '={{ $parameter.additionalFields.userEditCompany || undefined }}',
							country: '={{ $parameter.additionalFields.userEditCountry || undefined }}',
							first_name: '={{ $parameter.additionalFields.userEditFirstName || undefined }}',
							last_name: '={{ $parameter.additionalFields.userEditLastName || undefined }}',
							username: '={{ $parameter.additionalFields.userEditUserLogin || undefined }}',
							password: '={{ $parameter.additionalFields.userEditPassword || undefined }}',
							position: '={{ $parameter.additionalFields.userEditPosition || undefined }}',
							speaker_id: '={{ $parameter.additionalFields.userEditSpeakerID || undefined }}',
							storage_quota: '={{ $parameter.additionalFields.userEditStorageQuota !== "" ? $parameter.additionalFields.storage_quota : undefined }}',
						},
						headers: {
							'Content-Type': 'multipart/form-data',
						},
					},
				},
			},
			{
				name: 'Get Users',
				value: 'getusers',
				action: 'Get users',
				description: 'Get a list of users',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v2/users/',
					},
				},
			},
			{
				name: 'Get User',
				value: 'getuser',
				action: 'Get user',
				description: 'Get a user information',
				routing: {
					request: {
						method: 'GET',
						url: '/api/v2/users/get/',
						qs: {
							id: '={{ $parameter.userInfoID || undefined }}',
							email: '={{ $parameter.userInfoEmail || undefined }}',
						},
					},
				},
			},
		],
		default: 'getuser',
	},
	...userAdd,
	...userEdit,
	...userGet,
];
