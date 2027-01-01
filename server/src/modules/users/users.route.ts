import { createRoute, z } from "@hono/zod-openapi";
import {
  CreateUserRequestSchema,
  DeleteUserRequestSchema,
  UserResponseSchema,
} from "./users.schema";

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

export const createUsersRoute = createRoute({
  method: "post",
  path: "/",
  tags: ["Users"],
  summary: "Create a new user",
  request: {
    body: {
      required: true,
      content: {
        "application/json": {
          schema: CreateUserRequestSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: "User created successfully",
      content: {
        "application/json": {
          schema: UserResponseSchema,
        },
      },
    },
    409: {
      description: "Conflict - Email already in use",
      content: {
        "application/json": {
          schema: z.object({
            message: z
              .string()
              .openapi("Error message indicating the email is already in use"),
          }),
        },
      },
    },
  },
});

export const deleteUsersRoute = createRoute({
  method: "delete",
  path: "/",
  tags: ["Users"],
  summary: "Delete a user",
  request: {
    body: {
      required: true,
      content: {
        "application/json": {
          schema: DeleteUserRequestSchema,
        },
      },
    },
  },
  responses: {
    204: {
      description: "User deleted successfully",
    },
    404: {
      description: "User not found",
      content: {
        "application/json": {
          schema: z.object({
            message: z
              .string()
              .openapi("Error message indicating the user was not found"),
          }),
        },
      },
    },
  },
});
