import type { INodeProperties } from 'n8n-workflow';

const showOnlyForUserNotify = {
	operation: ['notifyuser'],
	resource: ['user'],
};

export const userNotify: INodeProperties[] = [
	{
		displayName: 'User ID or Email',
		name: 'userNotifyIdentity',
		type: 'options',
		displayOptions: { show: showOnlyForUserNotify },
		default: 'userid',
		description: "The user's ID or email to notify",
		options: [
			{
				name: 'User ID',
				value: 'userid',
			},
			{
				name: 'User Email',
				value: 'useremail',
			},
		],
	},
	{
		displayName: 'User ID',
		name: 'userNotifyID',
		type: 'string',
		required: true,
		default: '',
		hint: 'Specify the user by its unique identifier, as returned by Add User',
		displayOptions: {
			show: {
				...showOnlyForUserNotify,
				userNotifyIdentity: ['userid'],
			},
		},
	},
	{
		displayName: 'User Email',
		name: 'userNotifyEmail',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				...showOnlyForUserNotify,
				userNotifyIdentity: ['useremail'],
			},
		},
	},
];
