const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("<h1>Web-приложение работает</h1>");
});

app.get("/api/status", (req, res) => {
  res.json({ status: "success", message: "Сервер работает" });
});

app.post("/api/sum", (req, res) => {
  const { a, b } = req.body || {};
  if (typeof a !== "number" || typeof b !== "number") {
    return res.status(400).json({ error: "a и b должны быть числами" });
  }
  res.json({ result: a + b });
});

module.exports = app;

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Сервер запущен на порту ${PORT}`));
}
