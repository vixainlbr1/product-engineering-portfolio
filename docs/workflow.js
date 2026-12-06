/* Original, fictional browser demo. No live service or customer data. */
(function (root) {
  'use strict';
  class Workflow {
    constructor() {
      this.online = true;
      this.queued = false;
      this.receipt = null;
      this.writes = 0;
      this.log = [];
      this.receipts = new Map();
    }
    setOnline(value) {
      this.online = Boolean(value);
      this.log.push(this.online ? 'Connection restored.' : 'Connection lost. Local work can continue.');
    }
    capture() {
      if (this.receipt || this.queued) return;
      this.queued = true;
      this.log.push('Sample sign-off saved locally. This is not a completion receipt.');
    }
    sync({dropReply = false} = {}) {
      if (!this.queued || !this.online) return;
      const requestId = 'DEMO-104:signoff';
      let receipt = this.receipts.get(requestId);
      if (!receipt) {
        this.writes += 1;
        receipt = 'DEMO-RECEIPT-001';
        this.receipts.set(requestId, receipt);
      }
      if (dropReply) {
        this.log.push('Simulated server recorded the request, but the reply was lost. Keep it queued.');
        return;
      }
      this.queued = false;
      this.receipt = receipt;
      this.log.push('Receipt confirmed. The demo can now show the order as complete.');
    }
    get status() {
      return this.receipt ? 'Confirmed' : this.queued ? 'Pending confirmation' : 'Draft';
    }
  }
  if (typeof module !== 'undefined') module.exports = Workflow;
  else root.DemoWorkflow = Workflow;
}(globalThis));
