import type { INodeProperties } from 'n8n-workflow';
import { userAdd } from './add';
import { userEdit } from './edit';
import { userGet } from './get';
import { userNotify } from './notify';
import { removeApiKey } from '../../GenericFunctions';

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
					output: {
						postReceive: [
							{
								type: 'setKeyValue',
								properties: {
									id: '={{ $responseItem.id }}',
									message: '={{ $responseItem.message }}',
								},
							},
						],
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
							email: '={{ $parameter.userEditIdentityEmail }}',
							company: '={{ $parameter.additionalFields.userEditCompany || undefined }}',
							country: '={{ $parameter.additionalFields.userEditCountry || undefined }}',
							first_name: '={{ $parameter.additionalFields.userEditFirstName || undefined }}',
							last_name: '={{ $parameter.additionalFields.userEditLastName || undefined }}',
							position: '={{ $parameter.additionalFields.userEditPosition || undefined }}',
							storage_quota: '={{ $parameter.additionalFields.userEditStorageQuota !== "" ? $parameter.additionalFields.userEditStorageQuota : undefined }}',
						},
						headers: {
							'Content-Type': 'multipart/form-data',
						},
					},
					output: {
						postReceive: [
							{
								type: 'setKeyValue',
								properties: {
									id: '={{ $responseItem.id }}',
									message: '={{ $responseItem.message }}',
									changed: '={{ $responseItem.changed }}',
								},
							},
						],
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
					output: {
						postReceive: [
							{
								type: 'rootProperty',
								properties: {
									property: 'user',
								},
							},
							removeApiKey,
						],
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
						qs: {
							limit: '={{$parameter.userLimit}}',
						},
					},
					output: {
						postReceive: [
							{
								type: 'rootProperty',
								properties: {
									property: 'users',
								},
							},
							removeApiKey,
						],
					},
				},
			},
			{
				name: 'Notify User',
				value: 'notifyuser',
				action: 'Notify user',
				description:
					'Email a user about their account, or send a password reset if the account is already in use',
				routing: {
					request: {
						method: 'POST',
						url: '/api/v2/users/notify/',
						body: {
							id: '={{ $parameter.userNotifyID || undefined }}',
							email: '={{ $parameter.userNotifyEmail || undefined }}',
						},
						headers: {
							'Content-Type': 'multipart/form-data',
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
	...userNotify,
];
