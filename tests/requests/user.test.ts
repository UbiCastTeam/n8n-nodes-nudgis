import { describe, expect, it } from 'vitest';
import { removeApiKey } from '../../nodes/Nudgis/GenericFunctions';
import { operationRouting, resolveRequest } from '../request-helpers';

function keysReturnedBy(operation: string) {
	const postReceive = operationRouting('user', operation).output?.postReceive ?? [];
	for (const action of postReceive) {
		if (typeof action !== 'function' && action.type === 'setKeyValue') {
			return Object.keys(action.properties);
		}
	}
	return undefined;
}

describe('Add User', () => {
	it('sends the email and the names', async () => {
		const request = await resolveRequest({
			resource: 'user',
			operation: 'adduser',
			userEmail: 'ada@example.com',
			firstName: 'Ada',
			lastName: 'Lovelace',
		});

		expect(request.method).toBe('POST');
		expect(request.url).toBe('/api/v2/users/add/');
		expect(request.body).toEqual({
			email: 'ada@example.com',
			first_name: 'Ada',
			last_name: 'Lovelace',
		});
	});

	it('does not return the API key of the new user', () => {
		expect(keysReturnedBy('adduser')).toEqual(['id', 'message']);
	});
});

describe('Edit User', () => {
	const editUser = {
		resource: 'user',
		operation: 'edituser',
		userEditIdentityEmail: 'ada@example.com',
	};

	it('sends only the email of the user when nothing is edited', async () => {
		const request = await resolveRequest(editUser);

		expect(request.method).toBe('POST');
		expect(request.url).toBe('/api/v2/users/edit/');
		expect(request.body).toEqual({ email: 'ada@example.com' });
	});

	it('sends the storage quota', async () => {
		const request = await resolveRequest({
			...editUser,
			additionalFields: { userEditStorageQuota: 10 },
		});

		expect(request.body).toEqual({ email: 'ada@example.com', storage_quota: 10 });
	});

	it('sends the profile fields under their API names', async () => {
		const request = await resolveRequest({
			...editUser,
			additionalFields: {
				userEditCompany: 'UbiCast',
				userEditCountry: 'France',
				userEditFirstName: 'Ada',
				userEditLastName: 'Lovelace',
				userEditPosition: 'Engineer',
			},
		});

		expect(request.body).toEqual({
			email: 'ada@example.com',
			company: 'UbiCast',
			country: 'France',
			first_name: 'Ada',
			last_name: 'Lovelace',
			position: 'Engineer',
		});
	});

	it('cannot change what gives access to the account', () => {
		const body = operationRouting('user', 'edituser').request?.body;

		expect(body).not.toHaveProperty('password');
		expect(body).not.toHaveProperty('username');
		expect(body).not.toHaveProperty('speaker_id');
	});

	it('does not return the API key of the user', () => {
		expect(keysReturnedBy('edituser')).toEqual(['id', 'message', 'changed']);
	});
});

describe('Get User', () => {
	const getUser = { resource: 'user', operation: 'getuser' };

	it('asks for the user by email by default', async () => {
		const request = await resolveRequest({ ...getUser, userInfoEmail: 'ada@example.com' });

		expect(request.method).toBe('GET');
		expect(request.url).toBe('/api/v2/users/get/');
		expect(request.qs).toEqual({ email: 'ada@example.com' });
	});

	it('asks for the user by ID', async () => {
		const request = await resolveRequest({ ...getUser, userInfo: 'userid', userInfoID: '42' });

		expect(request.qs).toEqual({ id: '42' });
	});

	it('returns the user itself, without their API key', () => {
		expect(operationRouting('user', 'getuser').output?.postReceive).toEqual([
			{ type: 'rootProperty', properties: { property: 'user' } },
			removeApiKey,
		]);
	});
});

describe('Get Users', () => {
	it('sends the limit', async () => {
		const request = await resolveRequest({
			resource: 'user',
			operation: 'getusers',
			userLimit: 200,
		});

		expect(request.method).toBe('GET');
		expect(request.url).toBe('/api/v2/users/');
		expect(request.qs).toEqual({ limit: 200 });
	});

	it('returns one item per user, without their API key', () => {
		expect(operationRouting('user', 'getusers').output?.postReceive).toEqual([
			{ type: 'rootProperty', properties: { property: 'users' } },
			removeApiKey,
		]);
	});
});

describe('Notify User', () => {
	const notifyUser = { resource: 'user', operation: 'notifyuser' };

	it('identifies the user by ID by default', async () => {
		const request = await resolveRequest({ ...notifyUser, userNotifyID: '42' });

		expect(request.method).toBe('POST');
		expect(request.url).toBe('/api/v2/users/notify/');
		expect(request.body).toEqual({ id: '42' });
	});

	it('identifies the user by email', async () => {
		const request = await resolveRequest({
			...notifyUser,
			userNotifyIdentity: 'useremail',
			userNotifyEmail: 'ada@example.com',
		});

		expect(request.body).toEqual({ email: 'ada@example.com' });
	});

	it('ignores an email left over after switching back to the ID', async () => {
		const request = await resolveRequest({
			...notifyUser,
			userNotifyIdentity: 'userid',
			userNotifyID: '42',
			userNotifyEmail: 'ada@example.com',
		});

		expect(request.body).toEqual({ id: '42' });
	});
});
