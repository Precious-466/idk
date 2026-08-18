process.env.JWT_SECRET = "test-secret-for-jest-only";

const mongoose = require("mongoose");
const request = require("supertest");
const { MongoMemoryServer } = require("mongodb-memory-server");
const app = require("../app");

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("POST /api/auth/signup", () => {
  it("creates a new user and returns a 201 status", async () => {
    const res = await request(app).post("/api/auth/signup").send({
      username: "testuser",
      email: "testuser@example.com",
      password: "password123",
    });

    expect(res.status).toBe(201);
    expect(res.body.userID).toBeDefined();
  });
});

describe("POST /api/auth/login", () => {
  it("logs in an existing user and returns a token", async () => {
    await request(app).post("/api/auth/signup").send({
      username: "loginuser",
      email: "loginuser@example.com",
      password: "password123",
    });

    const res = await request(app).post("/api/auth/login").send({
      email: "loginuser@example.com",
      password: "password123",
    });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it("rejects login with the wrong password", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "loginuser@example.com",
      password: "wrongpassword",
    });

    expect(res.status).toBe(401);
  });
});
