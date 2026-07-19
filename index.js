const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (_, res) => {
  res.send("Railway Test Backend Working 🚀");
});

app.get("/health", (_, res) => {
  res.json({
    status: "ok",
    service: "railway-test",
    timestamp: new Date().toISOString(),
    port: PORT,
    node: process.version
  });
});

app.listen(PORT, () => {
  console.log(`Listening on ${PORT}`);
});