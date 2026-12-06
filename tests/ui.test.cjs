const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const Workflow = require('../docs/workflow.js');

test('controls render offline, lost-response, retry and reset states', () => {
  const docs = path.join(__dirname, '../docs');
  const template = fs.readFileSync(path.join(docs,'index.html'),'utf8');
  function node() {
    return {checked:false, addEventListener(name, fn) { this[name] = fn; },
      replaceChildren(...children) { this.children = children; }};
  }
  const elements = Object.fromEntries([...template.matchAll(/\bid="([^"]+)"/g)].map(([,id])=>[id,node()]));
  const document = {getElementById: id => elements[id], createElement: node};
  vm.runInNewContext(fs.readFileSync(path.join(docs,'ui.js'),'utf8'), {DemoWorkflow:Workflow,document});
  assert.equal(elements.sync.disabled,true);
  elements.network.click();
  elements.capture.click();
  assert.equal(elements.connection.textContent,'Offline');
  assert.equal(elements.status.textContent,'Pending confirmation');
  assert.equal(elements.sync.disabled,true);
  elements.network.click();
  elements.drop.checked = true;
  elements.sync.click();
  assert.equal(elements.writes.textContent,'1');
  assert.equal(elements.receipt.textContent,'Not received');
  elements.sync.click();
  assert.equal(elements.writes.textContent,'1');
  assert.equal(elements.receipt.textContent,'DEMO-RECEIPT-001');
  assert.equal(elements.status.textContent,'Confirmed');
  elements.reset.click();
  assert.equal(elements.writes.textContent,'0');
  assert.equal(elements.status.textContent,'Draft');
});
