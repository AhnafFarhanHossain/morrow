import type { RouteHandler } from "@hono/zod-openapi";
import type { getUsersRoute } from "./users.route";

export const getUsersHandler: RouteHandler<typeof getUsersRoute> = (c) =>
  c.json(
    {
      user_id: "507f1f77bcf86cd799439011",
      name: "Test User",
      email: "test@example.com",
      email_verified_at: "2024-01-01T00:00:00.000Z",
      status: "active" as const,
      pass_changed_at: "2024-01-01T00:00:00.000Z",
      last_login: "2024-01-01T00:00:00.000Z",
      created_at: "2024-01-01T00:00:00.000Z",
      updated_at: "2024-01-01T00:00:00.000Z",
    },
    200,
  );
