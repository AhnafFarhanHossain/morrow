/*

these schemas are just for internal-server API request and response validation. They are not meant to define the database schema. The database schema is defined in the {@file://course-categories.model.ts} file. 

peace - ahnaf

*/

import { z } from "@hono/zod-openapi";
import { objectIdSchema } from "../../shared/schemas/common";
import { COURSE_CATEGORY_DESCRIPTION } from "./courses.shared";

export const CourseCategoryResponseSchema = z
  .object({
    course_category_id: objectIdSchema(
      "course_category_id",
      "Course category's ID",
    ),
    name: z
      .string()
      .min(1, "Category name is required")
      .openapi({ description: "Course category's name" }),
    org_ref: objectIdSchema("org_ref", "Organization this category belongs to"),
    created_by: objectIdSchema(
      "created_by",
      "User who created the course category",
    ),
    description: z
      .string()
      .openapi({ description: "Course category's description" }),
    created_at: z.iso
      .datetime()
      .openapi({ description: "When the course category was created" }),
    updated_at: z.iso
      .datetime()
      .openapi({ description: "When the course category was last updated" }),
    slug: z
      .string()
      .min(1, "Category slug is required")
      .openapi({
        description: "Slug for the course category, used for URL building",
      }),
  })
  .openapi({ description: COURSE_CATEGORY_DESCRIPTION });

export const CreateCourseCategoryRequestSchema =
  CourseCategoryResponseSchema.omit({
    course_category_id: true,
    created_by: true,
    created_at: true,
    updated_at: true,
  });

export const UpdateCourseCategoryRequestSchema =
  CreateCourseCategoryRequestSchema.omit({
    org_ref: true,
  }).partial();

export const DeleteCourseCategoryRequestSchema =
  CourseCategoryResponseSchema.pick({
    course_category_id: true,
  });

export type CourseCategoryResponseSchemaType = z.infer<
  typeof CourseCategoryResponseSchema
>;
export type CreateCourseCategoryRequestSchemaType = z.infer<
  typeof CreateCourseCategoryRequestSchema
>;
export type UpdateCourseCategoryRequestSchemaType = z.infer<
  typeof UpdateCourseCategoryRequestSchema
>;
export type DeleteCourseCategoryRequestSchemaType = z.infer<
  typeof DeleteCourseCategoryRequestSchema
>;
