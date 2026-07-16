import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import app from "../app";
import { prisma } from "../db/prisma";

describe("Todo API Endpoints", () => {
  let createdTodoId: number;

  beforeAll(async () => {
  });

  afterAll(async () => {
    if (createdTodoId) {
      await prisma.todo.delete({ where: { id: createdTodoId } }).catch(() => {});
    }
    await prisma.$disconnect();
  });

  it("GET /api/todos should return a list of todos", async () => {
    const res = await request(app).get("/api/todos");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("POST /api/todos should create a new todo", async () => {
    const newTodo = {
      title: "Test Todo",
      description: "This is a test description",
      completed: false,
    };

    const res = await request(app).post("/api/todos").send(newTodo);
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.title).toBe(newTodo.title);

    createdTodoId = res.body.id;
  });

  it("GET /api/todos/:id should return the created todo", async () => {
    const res = await request(app).get(`/api/todos/${createdTodoId}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(createdTodoId);
    expect(res.body.title).toBe("Test Todo");
  });

  it("PUT /api/todos/:id should update the todo", async () => {
    const updateData = {
      title: "Updated Test Todo",
      completed: true,
    };

    const res = await request(app).put(`/api/todos/${createdTodoId}`).send(updateData);
    expect(res.status).toBe(200);
    expect(res.body.title).toBe(updateData.title);
    expect(res.body.completed).toBe(true);
  });

  it("DELETE /api/todos/:id should delete the todo", async () => {
    const res = await request(app).delete(`/api/todos/${createdTodoId}`);
    expect(res.status).toBe(204);

    const fetchRes = await request(app).get(`/api/todos/${createdTodoId}`);
    expect(fetchRes.status).toBe(404);
  });
});
