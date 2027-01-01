import test from 'node:test';
import assert from 'node:assert/strict';
import { parseCleanupOptions } from '../../scripts/cleanup-options.ts';

test('cleanup defaults to a dry run and a 24-hour grace period', () => {
  assert.deepEqual(parseCleanupOptions([]), { apply: false, minimumAgeHours: 24 });
  assert.deepEqual(parseCleanupOptions(['--apply']), { apply: true, minimumAgeHours: 24 });
  assert.deepEqual(parseCleanupOptions(['--min-age-hours=.5']), { apply: false, minimumAgeHours: 0.5 });
  assert.deepEqual(parseCleanupOptions(['--apply', '--min-age-hours=0']), { apply: true, minimumAgeHours: 0 });
});

test('invalid or ambiguous grace periods fail before any cleanup can start', () => {
  for (const option of ['', ' ', '-1', 'abc', 'Infinity', '0x0']) {
    assert.throws(() => parseCleanupOptions(['--apply', '--min-age-hours=' + option]));
  }
  assert.throws(() => parseCleanupOptions(['--min-age-hours=0', '--min-age-hours=24']));
  assert.throws(() => parseCleanupOptions(['--unknown']));
});
