import { Hono } from "hono";
import courses from "./courses";

const v1 = new Hono();

v1.get("/", (c) => {
  return c.json({ message: "Welcome to API V1" });
});

// list of all routes
v1.route("/courses", courses);

export default v1;