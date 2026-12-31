/*

these schemas are just for internal-server API request and response validation. They are not meant to define the database schema. The database schema is defined in the {@file://invitations.model.ts} file. 

peace - ahnaf

*/

import { z } from "@hono/zod-openapi";
import { mongodbObjectIdRegex } from "../../shared/utils";

export const InvitedRoleSchema = z.enum(["instructor", "student"]);

export const InvitationStatusSchema = z.enum(["active", "revoked", "expired"]);

export const InvitationResponseSchema = z.object({
  inv_id: z
    .string()
    .regex(
      mongodbObjectIdRegex,
      "Invalid inv_id format. Must match mongodb ObjectID format",
    )
    .openapi("Invitation's ID"),
  org_ref: z
    .string()
    .regex(
      mongodbObjectIdRegex,
      "Invalid org_ref format. Must match mongodb ObjectID format",
    )
    .openapi("Organization this invitation belongs to"),
  created_by: z
    .string()
    .regex(
      mongodbObjectIdRegex,
      "Invalid created_by format. Must match mongodb ObjectID format",
    )
    .openapi("User who created the invitation"),
  inv_token_hash: z.string().min(1).openapi("Hashed invitation token"),
  max_uses: z
    .number()
    .int()
    .min(1)
    .openapi("Maximum number of times this invitation can be used"),
  invited_role: InvitedRoleSchema.openapi("Role granted to invitees"),
  status: InvitationStatusSchema.openapi("Current invitation status"),
  invited_at: z.iso.datetime().openapi("When the invitation was created"),
  expires_at: z.iso.datetime().openapi("When the invitation expires"),
  revoked_at: z.iso
    .datetime()
    .nullable()
    .openapi("When the invitation was revoked"),
  created_at: z.iso.datetime().openapi("When the invitation was created"),
  updated_at: z.iso.datetime().openapi("When the invitation was last updated"),
});

export const CreateInvitationRequestSchema = z.object({
  org_ref: z
    .string()
    .regex(
      mongodbObjectIdRegex,
      "Invalid org_ref format. Must match mongodb ObjectID format",
    )
    .openapi("Organization to invite users to"),
  invited_role: InvitedRoleSchema.openapi("Role granted to invitees"),
  max_uses: z
    .number()
    .int()
    .min(1)
    .openapi("Maximum number of times this invitation can be used"),
  expires_at: z.iso.datetime().openapi("When the invitation expires"),
});

export const RevokeInvitationRequestSchema = z.object({
  inv_id: z
    .string()
    .regex(
      mongodbObjectIdRegex,
      "Invalid inv_id format. Must match mongodb ObjectID format",
    )
    .openapi("Invitation's ID"),
});

export type InvitationResponseSchemaType = z.infer<
  typeof InvitationResponseSchema
>;
export type CreateInvitationRequestSchemaType = z.infer<
  typeof CreateInvitationRequestSchema
>;
export type RevokeInvitationRequestSchemaType = z.infer<
  typeof RevokeInvitationRequestSchema
>;
export type InvitedRoleSchemaType = z.infer<typeof InvitedRoleSchema>;
export type InvitationStatusSchemaType = z.infer<typeof InvitationStatusSchema>;
