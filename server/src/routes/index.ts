import type { OpenAPIHono } from "@hono/zod-openapi";
import v1 from "./v1";
// import v2 from "./v2"; // Uncomment when v2 is implemented

export const apiVersions = [
  { version: "v1", basePath: "/api/v1", router: v1, deprecated: false },
  // add v2 when implemented
];

export function mountApiVersions(app: OpenAPIHono) {
  for (const { basePath, router } of apiVersions) {
    app.route(basePath, router);
  }
}
