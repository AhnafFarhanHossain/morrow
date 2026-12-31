/*

these schemas are just for internal-server API request and response validation. They are not meant to define the database schema. The database schema is defined in the {@file://orgs.model.ts} file. 

peace - ahnaf

*/

import { z } from "@hono/zod-openapi";
import { mongodbObjectIdRegex } from "../../shared/utils";

export const OrganizationResponseSchema = z.object({
  org_id: z
    .string()
    .regex(
      mongodbObjectIdRegex,
      "Invalid org_id format. Must match mongodb ObjectID format",
    )
    .openapi("Organization's ID"),
  name: z
    .string()
    .min(1, "Organization name is required")
    .openapi("Organization's name"),
  created_by: z.string().min(1, "Created by is required").openapi("Created by"),
  avatar_key: z.string().optional().openapi("Organization's avatar key in S3"),
  bio: z.string().optional().openapi("Organization's bio"),
  created_at: z.iso.datetime().openapi("Organization's creation date"),
  updated_at: z.iso.datetime().openapi("Organization's last update date"),
});

export const UpdateOrganizationRequestSchema = z.object({
  name: z.string().min(1, "Organization name is required").optional(),
  avatar_key: z.string().optional(),
  bio: z.string().optional(),
});

export const CreateOrganizationRequestSchema = z.object({
  name: z.string().min(1, "Organization name is required"),
  avatar_key: z.string().optional(),
  bio: z.string().optional(),
});

export const DeleteOrganizationRequestSchema = z.object({
  org_id: z
    .string()
    .regex(
      mongodbObjectIdRegex,
      "Invalid org_id format. Must match mongodb ObjectID format",
    )
    .openapi("Organization's ID"),
});
export type DeleteOrganizationRequestSchemaType = z.infer<
  typeof DeleteOrganizationRequestSchema
>;
export type CreateOrganizationRequestSchemaType = z.infer<
  typeof CreateOrganizationRequestSchema
>;
export type UpdateOrganizationRequestSchemaType = z.infer<
  typeof UpdateOrganizationRequestSchema
>;
export type OrganizationResponseSchemaType = z.infer<
  typeof OrganizationResponseSchema
>;
