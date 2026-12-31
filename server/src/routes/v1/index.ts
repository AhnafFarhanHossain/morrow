import courses from "../../modules/courses/courses.routes";
import { OpenAPIHono } from "@hono/zod-openapi";
import users from "../../modules/users";

const v1 = new OpenAPIHono();

v1.get("/", (c) => {
  return c.json({ message: "Welcome to API V1" });
});

// list of all routes
v1.route("/courses", courses);
v1.route("/users", users);

export default v1;
