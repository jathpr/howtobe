import assert from 'node:assert/strict';
import test from 'node:test';
import worker from './index.js';

function createObject({ body = 'video-data', size = 10, range } = {}) {
	return {
		size,
		range,
		httpEtag: '"video-etag"',
		writeHttpMetadata(headers) {
			headers.set('Content-Type', 'video/mp4');
		},
		body: new ReadableStream({
			start(controller) {
				controller.enqueue(new TextEncoder().encode(body));
				controller.close();
			},
		}),
	};
}

test('serves awareness from the existing misspelled R2 key', async () => {
	let receivedKey;
	const response = await worker.fetch(
		new Request('https://video.example/awareness/awareness.mp4', {
			headers: { Origin: 'http://127.0.0.1:4337' },
		}),
		{
			MEDIA: {
				async get(key) {
					receivedKey = key;
					return createObject();
				},
			},
		},
	);

	assert.equal(response.status, 200);
	assert.equal(receivedKey, 'awareness/awarness.mp4');
	assert.equal(response.headers.get('Access-Control-Allow-Origin'), 'http://127.0.0.1:4337');
});

test('streams the breathing video from its configured R2 key', async () => {
	let receivedKey;
	const response = await worker.fetch(
		new Request('https://video.example/awareness/breath.mp4'),
		{
			MEDIA: {
				async get(key) {
					receivedKey = key;
					return createObject();
				},
			},
		},
	);

	assert.equal(response.status, 200);
	assert.equal(receivedKey, 'awareness/breath.mp4');
});

test('streams Russian practice videos from their language-specific R2 keys', async () => {
	const receivedKeys = [];

	for (const path of ['ru/awareness.mp4', 'ru/breathing.mp4']) {
		const response = await worker.fetch(
			new Request(`https://video.example/${path}`),
			{
				MEDIA: {
					async get(key) {
						receivedKeys.push(key);
						return createObject();
					},
				},
			},
		);
		assert.equal(response.status, 200);
	}

	assert.deepEqual(receivedKeys, ['ru/awareness.mp4', 'ru/breathing.mp4']);
});

test('allows English practice video keys to remain unavailable until upload', async () => {
	const receivedKeys = [];

	for (const path of ['en/awareness.mp4', 'en/breathing.mp4']) {
		const response = await worker.fetch(
			new Request(`https://video.example/${path}`),
			{
				MEDIA: {
					async get(key) {
						receivedKeys.push(key);
						return null;
					},
				},
			},
		);
		assert.equal(response.status, 404);
	}

	assert.deepEqual(receivedKeys, ['en/awareness.mp4', 'en/breathing.mp4']);
});

test('streams Mina from its configured R2 key', async () => {
	let receivedKey;
	const response = await worker.fetch(
		new Request('https://video.example/Mina.mp4'),
		{
			MEDIA: {
				async get(key) {
					receivedKey = key;
					return createObject();
				},
			},
		},
	);

	assert.equal(response.status, 200);
	assert.equal(receivedKey, 'Mina.mp4');
});

test('passes byte ranges to R2 and returns a partial response', async () => {
	let receivedRange;
	const response = await worker.fetch(
		new Request('https://video.example/awareness/demo_be.mp4', {
			headers: { Origin: 'https://jathpr.github.io', Range: 'bytes=2-5' },
		}),
		{
			MEDIA: {
				async get(_key, options) {
					receivedRange = options.range.get('Range');
					return createObject({
						body: 'data',
						size: 10,
						range: { offset: 2, length: 4 },
					});
				},
			},
		},
	);

	assert.equal(receivedRange, 'bytes=2-5');
	assert.equal(response.status, 206);
	assert.equal(response.headers.get('Content-Range'), 'bytes 2-5/10');
	assert.equal(response.headers.get('Content-Length'), '4');
	assert.equal(response.headers.get('Access-Control-Allow-Origin'), 'https://jathpr.github.io');
	assert.equal(await response.text(), 'data');
});

test('returns metadata for HEAD without reading the video body', async () => {
	let headCalls = 0;
	let getCalls = 0;
	const response = await worker.fetch(
		new Request('https://video.example/awareness/demo_be.mp4', { method: 'HEAD' }),
		{
			MEDIA: {
				async head() {
					headCalls += 1;
					return createObject({ size: 123 });
				},
				async get() {
					getCalls += 1;
					return createObject();
				},
			},
		},
	);

	assert.equal(response.status, 200);
	assert.equal(response.headers.get('Content-Length'), '123');
	assert.equal(headCalls, 1);
	assert.equal(getCalls, 0);
	assert.equal(await response.text(), '');
});

test('rejects write methods', async () => {
	const response = await worker.fetch(
		new Request('https://video.example/awareness/demo_be.mp4', { method: 'PUT' }),
		{ MEDIA: {} },
	);

	assert.equal(response.status, 405);
	assert.equal(response.headers.get('Allow'), 'GET, HEAD, OPTIONS');
});
