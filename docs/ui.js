'use strict';
let model = new globalThis.DemoWorkflow();
const get = id => document.getElementById(id);
function render() {
  get('connection').textContent = model.online ? 'Online' : 'Offline';
  get('status').textContent = model.status;
  get('writes').textContent = String(model.writes);
  get('receipt').textContent = model.receipt ?? 'Not received';
  get('network').textContent = model.online ? 'Go offline' : 'Reconnect';
  get('capture').disabled = Boolean(model.queued || model.receipt);
  get('sync').disabled = !(model.queued && model.online);
  get('drop').disabled = Boolean(model.receipt);
  const items = model.log.length ? [...model.log].reverse() : ['Ready. Nothing has been saved yet.'];
  get('log').replaceChildren(...items.map(text => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  }));
}
get('network').addEventListener('click', () => { model.setOnline(!model.online); render(); });
get('capture').addEventListener('click', () => { model.capture(); render(); });
get('sync').addEventListener('click', () => {
  model.sync({dropReply: get('drop').checked});
  get('drop').checked = false;
  render();
});
get('reset').addEventListener('click', () => { model = new globalThis.DemoWorkflow(); get('drop').checked = false; render(); });
render();
