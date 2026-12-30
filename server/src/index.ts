import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import v1 from "./routes/v1";

// setup with versioaning
const app = new Hono().basePath(`/api`);

// logger
app.use("*", logger());
// cors
app.use("*", cors());

app.get("/", (c) => {
  return c.text("Welcome to Morrow API! Current API Version: 1.0.0");
});

const routes = app.route("/v1", v1);

app.get("/health", (c) => {
  return c.json({ status: "ok" });
});

export type AppType = typeof routes;
export default {
  port: 4000,
  fetch: app.fetch,
};
