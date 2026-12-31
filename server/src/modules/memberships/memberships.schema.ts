/*

these schemas are just for internal-server API request and response validation. They are not meant to define the database schema. The database schema is defined in the {@file://memberships.model.ts} file. 

peace - ahnaf

*/

import { z } from "@hono/zod-openapi";
import { objectIdSchema } from "../../shared/schemas/common";

export const MembershipRoleSchema = z.enum([
  "admin",
  "instructor",
  "student",
  "owner",
]);

export const OrganizationResponseSchema = z.object({
  membership_id: objectIdSchema("membership_id", "Membership's ID"),
  enrollee: objectIdSchema(
    "enrollee",
    "User who is enrolled/to be enrolled in the organization",
  ),
  org_ref: objectIdSchema("org_ref", "Organization this membership belongs to"),
  role: MembershipRoleSchema.openapi({
    description: "Role of the user in the organization",
  }),
  joined_at: z.iso
    .datetime()
    .openapi({ description: "When the user joined the organization" }),
  invitation_ref: objectIdSchema("invitation_ref")
    .optional()
    .openapi({
      description:
        "Reference to the invitation that was used to join the organization",
    }),
  status: z
    .enum(["active", "kicked", "banned", "paused"])
    .openapi({
      description:
        "Membership status. Active means the membership is currently active, kicked means the user was removed from the organization, banned means the user was banned from the organization, paused means the user's membership is temporarily paused",
    }),
  ban_reason: z
    .string()
    .nullable()
    .optional()
    .openapi({
      description: "Reason for banning the user from the organization",
    }),
  created_at: z.iso
    .datetime()
    .openapi({ description: "When the membership was created" }),
  updated_at: z.iso
    .datetime()
    .openapi({ description: "When the membership was last updated" }),
});

export const CreateMembershipRequestSchema = OrganizationResponseSchema.pick({
  org_ref: true,
  enrollee: true,
  role: true,
});

export const UpdateMembershipRequestSchema = OrganizationResponseSchema.pick({
  membership_id: true,
  role: true,
});

export const DeleteMembershipRequestSchema = OrganizationResponseSchema.pick({
  membership_id: true,
});

export type OrganizationResponseSchemaType = z.infer<
  typeof OrganizationResponseSchema
>;
export type CreateMembershipRequestSchemaType = z.infer<
  typeof CreateMembershipRequestSchema
>;
export type UpdateMembershipRequestSchemaType = z.infer<
  typeof UpdateMembershipRequestSchema
>;
export type DeleteMembershipRequestSchemaType = z.infer<
  typeof DeleteMembershipRequestSchema
>;
export type MembershipRoleSchemaType = z.infer<typeof MembershipRoleSchema>;
