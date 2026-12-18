import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';
import { createTestPng } from '../system-test-utils.mjs';

const requireStorage = createRequire(
	new URL('../../apps/storage/package.json', import.meta.url),
);
const sharp = requireStorage('sharp');

test('system E2E PNG is valid under the production image decoder', async () => {
	const image = createTestPng();
	const { data, info } = await sharp(image)
		.raw()
		.toBuffer({ resolveWithObject: true });

	assert.equal(info.width, 2);
	assert.equal(info.height, 2);
	assert.equal(info.channels, 3);
	assert.equal(data.length, 12);
	assert.deepEqual([...data], Array(4).fill([255, 0, 0]).flat());
});
