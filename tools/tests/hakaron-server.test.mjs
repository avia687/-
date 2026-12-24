import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const base = "http://127.0.0.1:4555/api/orders";
let server;
before(async () => {
  server = spawn(process.execPath, ["index.js"], { cwd: fileURLToPath(new URL("../../server", import.meta.url)), env: { PATH: process.env.PATH, PORT: "4555" }, stdio: "ignore" });
  for (let i = 0; i < 50; i++) { try { await fetch(base); return; } catch { await new Promise((r) => setTimeout(r, 100)); } }
  throw new Error("server did not start");
});
after(() => server.kill());
const post = (b) => fetch(base, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) });

test("an order is created, listed and completed", async () => {
  const res = await post({ customerName: "בדיקה", customerPhone: "0500000000", items: [{ name: "טוסט", price: 20 }], total: 20 });
  const { orderId } = await res.json();
  assert.equal(res.status, 200);
  assert.equal((await (await fetch(base)).json()).filter((o) => o.id === orderId).length, 1);
  assert.equal((await fetch(`${base}/${orderId}/ready`, { method: "PUT" })).status, 200);
  assert.equal((await (await fetch(base)).json()).length, 0);
});
test("bad orders are refused", async () => {
  assert.equal((await post({ customerName: "x" })).status, 400);
  assert.equal((await fetch(`${base}/999/ready`, { method: "PUT" })).status, 404);
});
