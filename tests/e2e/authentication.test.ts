import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { requiredEnvironmentVariable, runOperation, startN8n, stopN8n } from './n8n-container';

describe('with an invalid API key', () => {
	beforeAll(async () => {
		await startN8n(requiredEnvironmentVariable('NUDGIS_E2E_URL'), 'invalid-api-key');
	});

	afterAll(async () => {
		await stopN8n();
	});

	it('the operation fails with the refusal of Nudgis', async () => {
		const getUsers = runOperation({ resource: 'user', operation: 'getusers', userLimit: 1 });

		await expect(getUsers).rejects.toThrow(/Forbidden|403/);
	});
});
