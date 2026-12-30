import { Hono } from "hono";

const courses = new Hono().get("/", (c) => {
  return c.json({ message: "Welcome to Courses API V1" });
});

export default courses;
