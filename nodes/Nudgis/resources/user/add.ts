import type { INodeProperties } from 'n8n-workflow';

const showOnlyForUserAdd = {
	operation: ['adduser'],
	resource: ['user'],
};

export const userAdd: INodeProperties[] = [
	{
	  displayName: 'User Email',
	  name: 'userEmail',
	  type: 'string',
	  required: true,
	  default: '',
	  displayOptions: { show: showOnlyForUserAdd },
	},
	{
	  displayName: 'User First Name',
	  name: 'firstName',
	  type: 'string',
	  default: '',
	  displayOptions: { show: showOnlyForUserAdd },
	},
	{
	  displayName: 'User Last Name',
	  name: 'lastName',
	  type: 'string',
	  default: '',
	  displayOptions: { show: showOnlyForUserAdd },
	},
];