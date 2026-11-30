"use strict";

const express = require("express");
const { createTaskRouter } = require("./tasks");

const app = express();
app.use(express.json());

// Health check used by the ALB target group and smoke tests.
app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.use("/tasks", createTaskRouter());

const PORT = process.env.PORT || 4000;

/* istanbul ignore next */
if (require.main === module) {
  app.listen(PORT, () => console.log(`API listening on :${PORT}`));
}

module.exports = app;
