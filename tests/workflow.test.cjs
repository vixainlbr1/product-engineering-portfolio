const assert = require('node:assert/strict');
const test = require('node:test');
const Workflow = require('../docs/workflow.js');

test('offline sign-off is queued and never marks order complete', () => {
  const flow = new Workflow();
  flow.setOnline(false);
  flow.capture();
  flow.sync();
  assert.equal(flow.status, 'Pending confirmation');
  assert.equal(flow.receipt, null);
  assert.equal(flow.writes, 0);
});

test('server acknowledgement is required before showing completion', () => {
  const flow = new Workflow();
  flow.capture();
  flow.sync();
  assert.equal(flow.status, 'Confirmed');
  assert.equal(flow.writes, 1);
  assert.ok(flow.receipt);
  assert.equal(flow.queued, false);
});

test('retry after lost acknowledgement reuses the original request', () => {
  const flow = new Workflow();
  flow.capture();
  flow.sync({dropReply: true});
  flow.sync({dropReply: true});
  assert.equal(flow.status, 'Pending confirmation');
  assert.equal(flow.writes, 1);
  flow.sync();
  flow.capture();
  flow.sync();
  assert.equal(flow.status, 'Confirmed');
  assert.equal(flow.writes, 1);
});

test('cannot sync or complete a draft before capturing it', () => {
  const flow = new Workflow();
  flow.sync();
  assert.equal(flow.status, 'Draft');
  assert.equal(flow.writes, 0);
});
