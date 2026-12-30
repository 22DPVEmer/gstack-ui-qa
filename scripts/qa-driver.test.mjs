import test from 'node:test';
import assert from 'node:assert/strict';

import { filterHttpErrorLines, httpStatusFromNetworkLine } from './qa-driver.mjs';

test('font filenames containing 400/500 with a 200 status are not HTTP errors', () => {
  const lines = [
    'GET http://localhost:3000/fonts/puhuiti-400.woff2 -> 200',
    'GET http://localhost:3000/fonts/puhuiti-500.woff2 -> 200',
  ];
  assert.equal(httpStatusFromNetworkLine(lines[0]), 200);
  assert.deepEqual(filterHttpErrorLines(lines), []);
});

test('real 404/500/502 statuses after -> are HTTP errors', () => {
  const lines = [
    'GET http://localhost:3000/missing -> 404',
    'POST http://localhost:3000/api/save -> 500',
    'GET http://localhost:3000/api/proxy -> 502',
    'GET http://localhost:3000/fonts/puhuiti-400.woff2 -> 200',
  ];
  assert.deepEqual(filterHttpErrorLines(lines), lines.slice(0, 3));
});

test('fallback without -> strips URLs, paths and filenames before reading status', () => {
  assert.equal(
    httpStatusFromNetworkLine('GET http://localhost:3000/fonts/puhuiti-400.woff2 200'),
    200,
  );
  assert.deepEqual(
    filterHttpErrorLines([
      'GET http://localhost:3000/fonts/puhuiti-500.woff2 200',
      'GET /api/items 500',
      'puhuiti-400.woff2 200',
    ]),
    ['GET /api/items 500'],
  );
});

test('real gstack browse Unicode arrow (→) format parses status directly', () => {
  const lines = [
    'GET http://127.0.0.1:33427/fonts/puhuiti-400.woff2 → 200 (152ms, 12B)',
    'GET http://127.0.0.1:33427/fonts/puhuiti-500.woff2 → 200 (152ms, 12B)',
    'GET http://127.0.0.1:33427/missing-item → 404 (11ms, 19B)',
    'GET http://127.0.0.1:33427/api/boom → 500 (11ms, 22B)',
  ];
  assert.equal(httpStatusFromNetworkLine(lines[0]), 200);
  assert.equal(httpStatusFromNetworkLine(lines[2]), 404);
  assert.deepEqual(filterHttpErrorLines(lines), lines.slice(2));
});
