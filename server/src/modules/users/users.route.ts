import { createRoute } from "@hono/zod-openapi";
import { UserResponseSchema } from "./users.schema";

export const getUsersRoute = createRoute({
  method: "get",
  path: "/",
  tags: ["Users"],
  responses: {
    200: {
      description: "Test user response",
      content: {
        "application/json": {
          schema: UserResponseSchema,
        },
      },
    },
  },
});
