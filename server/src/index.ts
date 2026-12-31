import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { OpenAPIHono } from "@hono/zod-openapi";
import { mountDocs } from "./config/openapi";
import { mountApiVersions } from "./routes/index";

// setup app for gloabl use
const root = new OpenAPIHono();
const api = new OpenAPIHono();

api.openAPIRegistry.registerComponent("securitySchemes", "Bearer", {
  type: "http",
  scheme: "bearer",
});

// logger
api.use("*", logger());
// cors
api.use("*", cors());

api.get("/", (c) => {
  return c.text("Welcome to Morrow API! Current API Version: 1.0.0");
});

// mount api versions automatically
mountApiVersions(api);

api.get("/health", (c) => {
  return c.json({ status: "ok" });
});

// expose openapi doc
mountDocs(api, {
  apiUrl: "http://localhost:4000",
  version: "1.0.0",
  enableDocs: process.env.NODE_ENV !== "production",
});

export default {
  port: 4000,
  fetch: api.fetch,
};
