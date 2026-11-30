"use strict";

const request = require("supertest");
const app = require("./index");

describe("task API", () => {
  it("reports healthy", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  it("rejects a task with no title", async () => {
    const res = await request(app).post("/tasks").send({});
    expect(res.status).toBe(400);
  });

  it("creates and lists a task", async () => {
    const created = await request(app).post("/tasks").send({ title: "write tests" });
    expect(created.status).toBe(201);
    expect(created.body.title).toBe("write tests");

    const list = await request(app).get("/tasks");
    expect(list.body.length).toBeGreaterThan(0);
  });
});
