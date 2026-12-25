import assert from 'node:assert/strict';
import { test } from 'node:test';
import { queryString } from '../../src/utils/component.js';

test('queryString ignore les valeurs vides', () => {
  assert.equal(queryString({ q: 'plomb', city: '', page: null }), '?q=plomb');
  assert.equal(queryString({}), '');
});
