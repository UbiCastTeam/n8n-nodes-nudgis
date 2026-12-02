import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { requiredEnvironmentVariable, runOperation, startN8n, stopN8n } from './n8n-container';

describe('user lifecycle', () => {
	const nudgisUrl = requiredEnvironmentVariable('NUDGIS_E2E_URL');
	const apiKey = requiredEnvironmentVariable('NUDGIS_E2E_API_KEY');
	const email = `n8n-nodes-nudgis-e2e-${Date.now()}@example.com`;
	let userId: string | undefined;

	const getUser = () =>
		runOperation({ resource: 'user', operation: 'getuser', userInfo: 'userid', userInfoID: userId });

	// The node has no operation to delete a user: the test removes its own through the API.
	async function deleteUser() {
		const body = new FormData();
		body.append('id', String(userId));
		const response = await fetch(`${nudgisUrl}/api/v2/users/delete/`, {
			method: 'POST',
			headers: { 'api-key': apiKey },
			body,
		});
		if (!response.ok) {
			throw new Error(`The test user ${userId} could not be deleted: HTTP ${response.status}`);
		}
	}

	beforeAll(async () => {
		await startN8n(nudgisUrl, apiKey);
	});

	afterAll(async () => {
		if (userId) {
			await deleteUser();
		}
		await stopN8n();
	});

	it('adds a user without returning their API key', async () => {
		const [added] = await runOperation({
			resource: 'user',
			operation: 'adduser',
			userEmail: email,
			firstName: 'End-to-end',
			lastName: 'Test',
		});

		expect(Object.keys(added).sort()).toEqual(['id', 'message']);
		userId = String(added.id);
	});

	it('returns the user by ID, without their API key', async () => {
		const [found] = await getUser();

		expect(found).toMatchObject({ email, first_name: 'End-to-end', last_name: 'Test' });
		expect(found).not.toHaveProperty('api_key');
	});

	it('edits the storage quota of the user', async () => {
		const [edited] = await runOperation({
			resource: 'user',
			operation: 'edituser',
			userEditIdentityEmail: email,
			additionalFields: { userEditStorageQuota: 1 },
		});
		expect(edited.changed).toEqual(['storage_quota']);

		const [found] = await getUser();
		expect(found).toMatchObject({ storage_quota: 1 });
	});

	it('lists users, one item per user, without their API key', async () => {
		const users = await runOperation({ resource: 'user', operation: 'getusers', userLimit: 1 });

		expect(users).toHaveLength(1);
		expect(users[0]).toHaveProperty('email');
		expect(users[0]).not.toHaveProperty('api_key');
	});
});
