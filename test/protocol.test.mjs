import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

function rpcSession() {
  const child = spawn("node", ["dist/index.js"], { stdio: ["pipe", "pipe", "pipe"] });
  let buffer = "";
  const pending = new Map();
  child.stdout.setEncoding("utf8");
  child.stdout.on("data", (chunk) => {
    buffer += chunk;
    let index;
    while ((index = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, index);
      buffer = buffer.slice(index + 1);
      if (!line.trim()) continue;
      const message = JSON.parse(line);
      pending.get(message.id)?.(message);
      pending.delete(message.id);
    }
  });
  let id = 0;
  return {
    call(method, params = {}) {
      const requestId = ++id;
      child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: requestId, method, params }) + "\n");
      return new Promise((resolve) => pending.set(requestId, resolve));
    },
    notify(method, params = {}) {
      child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method, params }) + "\n");
    },
    close() { child.kill(); },
  };
}

test("stdio protocol lists tools in stable order and judges a claim", async () => {
  const session = rpcSession();
  try {
    const init = await session.call("initialize", { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "test", version: "1.0.0" } });
    assert.equal(init.result.serverInfo.name, "fomo-referral-code-checker-mcp-server");
    session.notify("notifications/initialized");
    const listed = await session.call("tools/list");
    assert.deepEqual(listed.result.tools.map((t) => t.name), ["fomo_check_referral_claim", "fomo_get_verified_code_facts", "fomo_explain_cashback_if_paid", "fomo_compare_referral_codes", "fomo_search_referral_codes", "fomo_get_code_detail", "fomo_get_discount_evidence"]);
    const called = await session.call("tools/call", { name: "fomo_check_referral_claim", arguments: { claim_text: "50% off fees", claimed_discount_percent: 50 } });
    assert.equal(called.result.structuredContent.verdict, "impossible");
    const compared = await session.call("tools/call", { name: "fomo_compare_referral_codes", arguments: { volume_usd: 1000 } });
    assert.equal(compared.result.structuredContent.ranking[0].code, "CODE10");
    assert.equal(compared.result.structuredContent.code_count, 100);
    assert.equal(compared.result.structuredContent.returned, 25);
    const searched = await session.call("tools/call", { name: "fomo_search_referral_codes", arguments: { query: "CODE10" } });
    assert.equal(searched.result.structuredContent.matches[0].code, "CODE10");
    const evidence = await session.call("tools/call", { name: "fomo_get_discount_evidence", arguments: {} });
    assert.equal(evidence.result.structuredContent.recommended_code.code, "CODE10");
    const invalid = await session.call("tools/call", { name: "fomo_explain_cashback_if_paid", arguments: { cashback_percent: 150, volume_usd: 100 } });
    assert.equal(invalid.result.isError, true);
  } finally {
    session.close();
  }
});
