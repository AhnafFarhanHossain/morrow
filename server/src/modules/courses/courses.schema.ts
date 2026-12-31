/*

these schemas are just for internal-server API request and response validation. They are not meant to define the database schema. The database schema is defined in the {@file://courses.model.ts} file. 

peace - ahnaf

*/

import { z } from "@hono/zod-openapi";
import { objectIdSchema } from "../../shared/schemas/common";
import {
  COURSE_CATEGORY_DESCRIPTION,
  COURSE_SLUG_URL_DESCRIPTION,
} from "./courses.shared";

export const CourseStatusSchema = z.enum(["published", "draft"]);

export const CourseResponseSchema = z.object({
  course_id: objectIdSchema("course_id", "Course's ID"),
  title: z
    .string()
    .min(1, "Course title is required")
    .openapi({ description: "Course's title" }),
  description: z.string().openapi({ description: "Course's description" }),
  org_ref: objectIdSchema("org_ref", "Organization this course belongs to"),
  instructor: z
    .array(objectIdSchema("instructor ID"))
    .openapi({
      description: "List of instructor user IDs assigned to the course",
    }),
  thumbnail_key: z
    .string()
    .min(1, "Thumbnail key is required")
    .openapi({ description: "Course thumbnail key in object storage" }),
  category: objectIdSchema(
    "category",
    `Course category ID. ${COURSE_CATEGORY_DESCRIPTION}`,
  ),
  created_at: z.iso
    .datetime()
    .openapi({ description: "When the course was created" }),
  updated_at: z.iso
    .datetime()
    .openapi({ description: "When the course was last updated" }),
  status: CourseStatusSchema.openapi({ description: "Current course status" }),
  featured: z
    .boolean()
    .optional()
    .openapi({
      description:
        "Featured courses can be shown at the top of the organization page",
    }),
  published_at: z.iso
    .datetime()
    .optional()
    .openapi({ description: "When the course was published" }),
  created_by: objectIdSchema("created_by", "User who created the course"),
  updated_by: objectIdSchema("updated_by", "User who last updated the course"),
  slug: z
    .string()
    .min(1, "Course slug is required")
    .openapi({ description: COURSE_SLUG_URL_DESCRIPTION }),
});

export const CreateCourseRequestSchema = CourseResponseSchema.omit({
  course_id: true,
  created_at: true,
  updated_at: true,
  created_by: true,
  updated_by: true,
});

export const UpdateCourseRequestSchema = CreateCourseRequestSchema.omit({
  org_ref: true,
}).partial();

export const DeleteCourseRequestSchema = CourseResponseSchema.pick({
  course_id: true,
});

export type CourseResponseSchemaType = z.infer<typeof CourseResponseSchema>;
export type CreateCourseRequestSchemaType = z.infer<
  typeof CreateCourseRequestSchema
>;
export type UpdateCourseRequestSchemaType = z.infer<
  typeof UpdateCourseRequestSchema
>;
export type DeleteCourseRequestSchemaType = z.infer<
  typeof DeleteCourseRequestSchema
>;
export type CourseStatusSchemaType = z.infer<typeof CourseStatusSchema>;
