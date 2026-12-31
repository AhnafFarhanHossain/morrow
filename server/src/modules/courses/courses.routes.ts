import { OpenAPIHono } from "@hono/zod-openapi";

const courses = new OpenAPIHono().get("/", (c) => {
  return c.json({ message: "Welcome to Courses API V1" });
});

export default courses;
