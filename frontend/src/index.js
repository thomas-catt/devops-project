"use strict";

const path = require("path");
const express = require("express");

const app = express();
const API_URL = process.env.API_URL || "http://localhost:4000";

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.get("/config.js", (_req, res) => {
  res.type("application/javascript").send(`window.API_URL = ${JSON.stringify(API_URL)};`);
});

app.use(express.static(path.join(__dirname, "public")));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Frontend listening on :${PORT}`));
