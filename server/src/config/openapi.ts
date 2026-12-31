import { swaggerUI } from "@hono/swagger-ui";
import { OpenAPIHono } from "@hono/zod-openapi";

// mount swagger UI from openAPI docs
export function mountDocs(
  app: OpenAPIHono,
  options: { apiUrl: string; version?: string; enableDocs?: boolean },
) {
  const enableDocs = options.enableDocs ?? true;
  if (!enableDocs) return;

  app.openAPIRegistry.registerComponent("securitySchemes", "BearerAuth", {
    type: "http",
    scheme: "bearer",
    bearerFormat: "JWT",
  });

  app.openAPIRegistry.registerComponent("securitySchemes", "OrgContext", {
    type: "apiKey",
    in: "header",
    name: "x-org-id",
  });

  app.doc("/docs", {
    openapi: "3.0.0",
    info: {
      title: "Morrow API",
      version: options.version ?? "1.0.0",
    },
    servers: [{ url: options.apiUrl, description: "Active API server" }],
  });

  app.get("/docs-ui", swaggerUI({ url: "/docs" }));
}

// create factory method to create new OpenAPIHono instances with default settings
export function createOpenApiApp() {
  return new OpenAPIHono({
    defaultHook: (result, c) => {
      if (!result.success) {
        return c.json(
          {
            error: "ValidationError",
            message: "Request validation failed",
            issues: result.error.issues,
          },
          422,
        );
      }
    },
  });
}
