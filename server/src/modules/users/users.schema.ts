/*

these schemas are just for internal-server API request and response validation. They are not meant to define the database schema. The database schema is defined in the {@file://users.model.ts} file. 

peace - ahnaf

*/

import { z } from "@hono/zod-openapi";
import { mongodbObjectIdRegex } from "../../shared/utils";

export const UserResponseSchema = z
  .object({
    user_id: z
      .string()
      .regex(
        mongodbObjectIdRegex,
        "Invalid user_id format. Must match mongodb ObjectID format",
      )
      .openapi("User's unique identifier in MongoDB ObjectID format"),
    name: z.string().min(1, "Name is required").openapi("User's full name"),
    email: z.email("Invalid email format").openapi("User's email address"),
    email_verified_at: z.iso
      .datetime()
      .openapi("Date and time when the user's email was verified"),
    avatar_key: z.string().optional().openapi("User's avatar key in S3"),
    bio: z.string().optional().openapi("User's bio"),
    status: z
      .enum(["active", "inactive", "deactivated", "suspended", "unverified"])
      .openapi(
        "User's status. Active means the user can access the system, inactive means the user cannot access the system, deactivated means the user has deactivated their account, suspended means the user has been suspended by an admin, unverified means the user has not verified their email",
      ),
    pass_changed_at: z.iso.datetime(),
    last_login: z.iso.datetime(),
    created_at: z.iso.datetime(),
    updated_at: z.iso.datetime(),
  })
  .openapi("UserResponse");

export const UpdateMeRequestSchema = z
  .object({
    name: z.string().min(1, "Name is required").optional(),
    avatar_key: z.string().optional(),
    bio: z.string().optional(),
  })
  .openapi("UpdateMeRequest");

export const DeleteUserRequestSchema = z.object({
  user_id: z
    .string()
    .regex(
      mongodbObjectIdRegex,
      "Invalid user_id format. Must match mongodb ObjectID format",
    )
    .openapi("User's ID"),
});

export const CreateUserRequestSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email("Invalid email format"),
  avatar_key: z.string().optional(),
  bio: z.string().optional(),
});

export type GetUserResponseSchemaType = z.infer<typeof UserResponseSchema>;
export type UpdateMeRequestSchemaType = z.infer<typeof UpdateMeRequestSchema>;
export type DeleteUserRequestSchemaType = z.infer<
  typeof DeleteUserRequestSchema
>;
export type CreateUserRequestSchemaType = z.infer<
  typeof CreateUserRequestSchema
>;
