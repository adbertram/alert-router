import { test } from 'node:test';
import assert from 'node:assert/strict';
import { routeAlert } from '../src/router.js';

test('critical alerts page the on-call engineer', () => {
  assert.equal(routeAlert({ service: 'billing', severity: 'critical' }).channel, 'pager');
});

test('warnings go to the ops chat', () => {
  assert.equal(routeAlert({ service: 'billing', severity: 'warning' }).channel, 'ops-chat');
});

test('alerts without a severity go to the daily digest', () => {
  assert.equal(routeAlert({ service: 'billing' }).channel, 'daily-digest');
});

test('an alert without a service is rejected', () => {
  assert.throws(() => routeAlert({ severity: 'critical' }), /service name/);
});
