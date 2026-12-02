import type { IExecuteSingleFunctions } from 'n8n-workflow';
import { describe, expect, it } from 'vitest';
import {
	appendFilledFields,
	channelIdentifier,
	languageOptions,
	removeApiKey,
	toNudgisDate,
	toYesNo,
} from '../../nodes/Nudgis/GenericFunctions';

describe('channelIdentifier', () => {
	it('adds the prefix matching the kind of identifier', () => {
		expect(channelIdentifier('c1251427e17b7o2plfg')).toBe('mscid-c1251427e17b7o2plfg');
		expect(channelIdentifier(undefined, 'Main channel/Sub channel')).toBe(
			'mscpath-Main channel/Sub channel',
		);
		expect(channelIdentifier(undefined, undefined, '12345')).toBe('mscref-12345');
	});

	it('does not add a prefix that is already there', () => {
		expect(channelIdentifier('mscid-c1251427e17b7o2plfg')).toBe('mscid-c1251427e17b7o2plfg');
		expect(channelIdentifier('', 'mscpath-Main')).toBe('mscpath-Main');
		expect(channelIdentifier('', '', 'mscref-12345')).toBe('mscref-12345');
	});

	it('takes the identifier first, then the path, then the reference', () => {
		expect(channelIdentifier('c1', 'Main', '12345')).toBe('mscid-c1');
		expect(channelIdentifier('', 'Main', '12345')).toBe('mscpath-Main');
	});

	it('returns nothing when every field is empty', () => {
		expect(channelIdentifier()).toBeUndefined();
		expect(channelIdentifier('', '', '')).toBeUndefined();
	});
});

describe('toYesNo', () => {
	it('converts the Yes and No choices', () => {
		expect(toYesNo('true')).toBe('yes');
		expect(toYesNo('false')).toBe('no');
	});

	it('converts booleans', () => {
		expect(toYesNo(true)).toBe('yes');
		expect(toYesNo(false)).toBe('no');
	});

	it('returns nothing for the Undefined choice and for an unset field', () => {
		expect(toYesNo('undefined')).toBeUndefined();
		expect(toYesNo(undefined)).toBeUndefined();
	});
});

describe('toNudgisDate', () => {
	it('formats a date without time zone as Nudgis expects it', () => {
		expect(toNudgisDate('2026-12-02T10:30:00')).toBe('2026-12-02 10:30:00');
		expect(toNudgisDate('2027-01-01T00:00:00.000')).toBe('2027-01-01 00:00:00');
	});

	it('leaves a date with a time zone untouched', () => {
		expect(toNudgisDate('2026-03-25T12:45:50+02:00')).toBe('2026-03-25T12:45:50+02:00');
		expect(toNudgisDate('2026-03-25T10:45:50Z')).toBe('2026-03-25T10:45:50Z');
	});

	it('keeps an empty or unset date as it is', () => {
		expect(toNudgisDate('')).toBe('');
		expect(toNudgisDate(undefined)).toBeUndefined();
	});
});

describe('appendFilledFields', () => {
	it('appends only the fields that have a value', () => {
		const formData = new FormData();

		appendFilledFields(formData, { title: 'Lecture', description: '', language: undefined });

		expect([...formData.entries()]).toEqual([['title', 'Lecture']]);
	});
});

describe('languageOptions', () => {
	it('uses three-letter codes, each one once', () => {
		const codes = languageOptions.map((option) => option.value);

		expect(codes.every((code) => /^[a-z]{3}$/.test(String(code)))).toBe(true);
		expect(new Set(codes).size).toBe(codes.length);
	});
});

describe('removeApiKey', () => {
	it('removes the API key of every item and keeps the other fields', async () => {
		const items = [
			{ json: { id: 1, email: 'ada@example.com', api_key: 'secret-1' } },
			{ json: { id: 2, email: 'bob@example.com', api_key: 'secret-2' } },
			{ json: { id: 3, email: 'eve@example.com' } },
		];

		const filteredItems = await removeApiKey.call({} as IExecuteSingleFunctions, items);

		expect(filteredItems.map((item) => item.json)).toEqual([
			{ id: 1, email: 'ada@example.com' },
			{ id: 2, email: 'bob@example.com' },
			{ id: 3, email: 'eve@example.com' },
		]);
	});
});
