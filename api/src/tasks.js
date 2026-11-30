"use strict";

const express = require("express");

/**
 * In-memory task store. A real deployment swaps this for PostgreSQL (pg).
 * Kept simple so the pipeline and tests have something to exercise.
 */
function createTaskRouter() {
  const router = express.Router();
  const tasks = [];
  let nextId = 1;

  router.get("/", (_req, res) => res.json(tasks));

  router.post("/", (req, res) => {
    const { title } = req.body || {};
    if (!title || typeof title !== "string") {
      return res.status(400).json({ error: "title is required" });
    }
    const task = { id: nextId++, title, done: false };
    tasks.push(task);
    res.status(201).json(task);
  });

  router.put("/:id", (req, res) => {
    const task = tasks.find((t) => t.id === Number(req.params.id));
    if (!task) return res.status(404).json({ error: "not found" });
    if (typeof req.body.done === "boolean") task.done = req.body.done;
    if (typeof req.body.title === "string") task.title = req.body.title;
    res.json(task);
  });

  router.delete("/:id", (req, res) => {
    const idx = tasks.findIndex((t) => t.id === Number(req.params.id));
    if (idx === -1) return res.status(404).json({ error: "not found" });
    tasks.splice(idx, 1);
    res.status(204).end();
  });

  return router;
}

module.exports = { createTaskRouter };
