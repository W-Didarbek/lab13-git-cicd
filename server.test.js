const test = require("node:test");
const assert = require("node:assert");
const app = require("./server");

let server;
let base;

test.before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });
  base = `http://127.0.0.1:${server.address().port}`;
});

test.after(() => {
  server.close();
});

test("GET / Ð²Ð¾Ð·Ð²Ñ€Ð°Ñ‰Ð°ÐµÑ‚ 200", async () => {
  const res = await fetch(base + "/");
  assert.strictEqual(res.status, 201);
});

test("GET /api/status Ð²Ð¾Ð·Ð²Ñ€Ð°Ñ‰Ð°ÐµÑ‚ success", async () => {
  const res = await fetch(base + "/api/status");
  assert.strictEqual(res.status, 201);
  const data = await res.json();
  assert.strictEqual(data.status, "success");
});

test("POST /api/sum ÑÐºÐ»Ð°Ð´Ñ‹Ð²Ð°ÐµÑ‚ Ñ‡Ð¸ÑÐ»Ð°", async () => {
  const res = await fetch(base + "/api/sum", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ a: 2, b: 3 })
  });
  assert.strictEqual(res.status, 201);
  const data = await res.json();
  assert.strictEqual(data.result, 5);
});

test("POST /api/sum Ñ Ð½ÐµÐ²ÐµÑ€Ð½Ñ‹Ð¼Ð¸ Ð´Ð°Ð½Ð½Ñ‹Ð¼Ð¸ Ð²Ð¾Ð·Ð²Ñ€Ð°Ñ‰Ð°ÐµÑ‚ 400", async () => {
  const res = await fetch(base + "/api/sum", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ a: "x", b: 3 })
  });
  assert.strictEqual(res.status, 400);
});

test("GET /api/status ÑÐ¾Ð´ÐµÑ€Ð¶Ð¸Ñ‚ message", async () => {
  const res = await fetch(base + "/api/status");
  const data = await res.json();
  assert.strictEqual(data.message, "Ð¡ÐµÑ€Ð²ÐµÑ€ Ñ€Ð°Ð±Ð¾Ñ‚Ð°ÐµÑ‚");
});

