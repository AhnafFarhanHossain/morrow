import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Welcome to Morrow API! Current API Version: 1.0.0");
});

app.get("/health", (c) => {
  return c.json({ status: "ok" });
})

export default {
  port: 4000,
  fetch: app.fetch,
};
