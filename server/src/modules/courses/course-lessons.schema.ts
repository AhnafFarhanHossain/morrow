/*

these schemas are just for internal-server API request and response validation. They are not meant to define the database schema. The database schema is defined in the {@file://course-lessons.model.ts} file. 

peace - ahnaf

*/

import { z } from "@hono/zod-openapi";
import { objectIdSchema } from "../../shared/schemas/common";
import {
  COURSE_SLUG_URL_DESCRIPTION,
  LESSON_TYPE_DESCRIPTION,
  orderIndexSchema,
} from "./courses.shared";

export const LessonTypeSchema = z.enum(["article", "podcast", "video"]);

export const CourseLessonResponseSchema = z
  .object({
    lesson_id: objectIdSchema("lesson_id", "Course lesson's ID"),
    title: z
      .string()
      .min(1, "Lesson title is required")
      .openapi({ description: "Course lesson's title" }),
    description: z
      .string()
      .openapi({ description: "Course lesson's description" }),
    created_by: objectIdSchema("created_by", "User who created the lesson"),
    lesson_type: LessonTypeSchema.openapi({
      description: LESSON_TYPE_DESCRIPTION,
    }),
    course_ref: objectIdSchema("course_ref", "Course this lesson belongs to"),
    module_ref: objectIdSchema(
      "module_ref",
      "Course module this lesson belongs to",
    ),
    created_at: z.iso
      .datetime()
      .openapi({ description: "When the lesson was created" }),
    org_ref: objectIdSchema("org_ref", "Organization this lesson belongs to"),
    lesson_key: z
      .string()
      .min(1, "Lesson key is required")
      .openapi({
        description:
          "Key to the lesson file stored in the Object Storage Database (Filebase)",
      }),
    slug: z
      .string()
      .min(1, "Lesson slug is required")
      .openapi({ description: COURSE_SLUG_URL_DESCRIPTION }),
    lesson_index: orderIndexSchema("Position of the lesson within its module"),
  })
  .openapi({ description: LESSON_TYPE_DESCRIPTION });

export const CreateCourseLessonRequestSchema = CourseLessonResponseSchema.omit({
  lesson_id: true,
  created_by: true,
  created_at: true,
});

export const UpdateCourseLessonRequestSchema =
  CreateCourseLessonRequestSchema.omit({
    course_ref: true,
    module_ref: true,
    org_ref: true,
  }).partial();

export const DeleteCourseLessonRequestSchema = CourseLessonResponseSchema.pick({
  lesson_id: true,
});

export type CourseLessonResponseSchemaType = z.infer<
  typeof CourseLessonResponseSchema
>;
export type CreateCourseLessonRequestSchemaType = z.infer<
  typeof CreateCourseLessonRequestSchema
>;
export type UpdateCourseLessonRequestSchemaType = z.infer<
  typeof UpdateCourseLessonRequestSchema
>;
export type DeleteCourseLessonRequestSchemaType = z.infer<
  typeof DeleteCourseLessonRequestSchema
>;
export type LessonTypeSchemaType = z.infer<typeof LessonTypeSchema>;
