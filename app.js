const express = require("express");
const os = require("os");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
    <h1>🚀 DevOps Project App</h1>
    <p>Hostname: ${os.hostname()}</p>
    <p>Version: 1.0</p>
  `);
});

app.get("/health", (req, res) => {
  res.json({ status: "UP" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});