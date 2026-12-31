import { z } from "@hono/zod-openapi";

export const ErrorSchema = z
  .object({
    error: z.string().openapi({ example: "ValidationError" }),
    message: z.string().openapi({ example: "Invalid request payload" }),
  })
  .openapi("Error");

export const OrgIdParamSchema = z.object({
  orgId: z
    .string()
    .min(1)
    .openapi({
      param: { name: "orgId", in: "path" },
      example: "674a1b2c3d4e5f6a7b8c9d0e",
    }),
});