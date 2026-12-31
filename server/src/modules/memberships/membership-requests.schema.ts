/*

these schemas are just for internal-server API request and response validation. They are not meant to define the database schema. The database schema is defined in the {@file://membership-requests.model.ts} file. 

peace - ahnaf

*/

import { z } from "@hono/zod-openapi";
import { objectIdSchema } from "../../shared/schemas/common";

export const MembershipRequestStatusSchema = z.enum([
  "accepted",
  "rejected",
  "pending",
]);

export const MembershipRequestResponseSchema = z.object({
  request_id: objectIdSchema("request_id", "Membership request's ID"),
  created_by: objectIdSchema(
    "created_by",
    "User who created the membership request",
  ),
  status: MembershipRequestStatusSchema.openapi({
    description: "Current membership request status",
  }),
  reviewer: objectIdSchema("reviewer")
    .nullable()
    .openapi({ description: "User who reviewed the membership request" }),
  reviewed_at: z.iso
    .datetime()
    .nullable()
    .openapi({ description: "When the membership request was reviewed" }),
  membership_ref: objectIdSchema("membership_ref")
    .optional()
    .openapi({
      description:
        "Reference to the created membership when the request is accepted",
    }),
  created_at: z.iso
    .datetime()
    .openapi({ description: "When the membership request was created" }),
  org_ref: objectIdSchema(
    "org_ref",
    "Organization this membership request belongs to",
  ),
});

export const CreateMembershipRequestRequestSchema =
  MembershipRequestResponseSchema.pick({
    org_ref: true,
  });

export const ReviewMembershipRequestSchema =
  MembershipRequestResponseSchema.pick({
    request_id: true,
  }).extend({
    status: z
      .enum(["accepted", "rejected"])
      .openapi({ description: "Decision for the membership request" }),
  });

export type MembershipRequestResponseSchemaType = z.infer<
  typeof MembershipRequestResponseSchema
>;
export type CreateMembershipRequestRequestSchemaType = z.infer<
  typeof CreateMembershipRequestRequestSchema
>;
export type ReviewMembershipRequestSchemaType = z.infer<
  typeof ReviewMembershipRequestSchema
>;
export type MembershipRequestStatusSchemaType = z.infer<
  typeof MembershipRequestStatusSchema
>;
