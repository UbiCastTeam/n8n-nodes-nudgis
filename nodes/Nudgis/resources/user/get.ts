import type { INodeProperties } from 'n8n-workflow';

const showOnlyForUserGet = {
	operation: ['getuser'],
	resource: ['user'],
};

const showOnlyForUserGetUsers = {
	operation: ['getusers'],
	resource: ['user'],
};


export const userGet: INodeProperties[] = [
	{
		displayName: 'User ID or Email',
		name: 'userInfo',
		type: 'options',
		displayOptions: { show: showOnlyForUserGet },
		default: 'useremail',
		description: "The user's ID or email to retrieve",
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
		name: 'userInfoID',
		type: 'string',
		default: '',
		hint: 'Specify the user by its unique identifier',
		displayOptions: {
			show: {
				...showOnlyForUserGet,
				userInfo: ['userid'],
			},
		},
	},
	{
		displayName: 'User Email',
		name: 'userInfoEmail',
		type: 'string',
		default: '',
		displayOptions: {
			show: {
				...showOnlyForUserGet,
				userInfo: ['useremail'],
			},
		},
	},
	{
		displayName: 'Limit',
		name: 'userLimit',
		type: 'number',
		displayOptions: { show: showOnlyForUserGetUsers },
		typeOptions: {
			maxValue: 500,
			minValue: 1,
		},
		default: 50,
		description: "Maximum number of results returned",
	},
];
