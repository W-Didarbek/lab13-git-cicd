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

test("GET / возвращает 200", async () => {
  const res = await fetch(base + "/");
  assert.strictEqual(res.status, 200);
});

test("GET /api/status возвращает success", async () => {
  const res = await fetch(base + "/api/status");
  assert.strictEqual(res.status, 200);
  const data = await res.json();
  assert.strictEqual(data.status, "success");
});

test("POST /api/sum складывает числа", async () => {
  const res = await fetch(base + "/api/sum", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ a: 2, b: 3 })
  });
  assert.strictEqual(res.status, 200);
  const data = await res.json();
  assert.strictEqual(data.result, 5);
});

test("POST /api/sum с неверными данными возвращает 400", async () => {
  const res = await fetch(base + "/api/sum", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ a: "x", b: 3 })
  });
  assert.strictEqual(res.status, 400);
});

test("GET /api/status содержит message", async () => {
  const res = await fetch(base + "/api/status");
  const data = await res.json();
  assert.strictEqual(data.message, "Сервер работает");
});
