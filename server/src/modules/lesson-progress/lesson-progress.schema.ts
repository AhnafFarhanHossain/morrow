/*

these schemas are just for internal-server API request and response validation. They are not meant to define the database schema. The database schema is defined in the {@file://lesson-progress.model.ts} file. 

peace - ahnaf

*/

import { z } from "@hono/zod-openapi";
import { objectIdSchema } from "../../shared/schemas/common";
import { LessonTypeSchema } from "../courses/course-lessons.schema";

const MEDIA_ONLY_FIELDS_DESCRIPTION =
  "These fields can be optional because lesson_type can also be article (text), where these fields become obsolete. (appropriate for Media Only)";

export const LessonProgressStatusSchema = z.enum(["in_progress", "completed"]);

export const LessonProgressResponseSchema = z
  .object({
    progress_id: objectIdSchema("progress_id", "Lesson progress's ID"),
    module_ref: objectIdSchema(
      "module_ref",
      "Can be used to show progress per module (e.g 3/4 modules completed)",
    ),
    course_ref: objectIdSchema("course_ref", "Course this lesson belongs to"),
    student_ref: objectIdSchema(
      "student_ref",
      "Student whose progress is being tracked",
    ),
    enrollment_ref: objectIdSchema(
      "enrollment_ref",
      "Course enrollment this progress record belongs to",
    ),
    lesson_ref: objectIdSchema("lesson_ref", "Lesson being tracked"),
    status: LessonProgressStatusSchema.openapi({
      description: "Current lesson progress status",
    }),
    last_activity_at: z.iso
      .datetime()
      .optional()
      .openapi({
        description: "When the student last interacted with this lesson",
      }),
    lesson_started_at: z.iso
      .datetime()
      .openapi({ description: "When the student started this lesson" }),
    lesson_type: LessonTypeSchema.openapi({
      description: "Type of the lesson (from course_lessons.lesson_type)",
    }),
    last_position_seconds: z
      .number()
      .min(0)
      .optional()
      .openapi({
        description: `Latest playback position in seconds. ${MEDIA_ONLY_FIELDS_DESCRIPTION}`,
      }),
    duration_seconds: z
      .number()
      .min(0)
      .optional()
      .openapi({
        description: `Total media duration in seconds. ${MEDIA_ONLY_FIELDS_DESCRIPTION}`,
      }),
    org_ref: objectIdSchema("org_ref", "Organization this progress belongs to"),
    completed_at: z.iso
      .datetime()
      .optional()
      .openapi({ description: "When the student completed this lesson" }),
  })
  .openapi({
    description:
      "Lesson progress is created whenever student starts a new lesson. After that, the lesson_progress updates based on duration of video watched, latest timestamp of that lesson (if lesson is audio/video)",
  });

export const CreateLessonProgressRequestSchema =
  LessonProgressResponseSchema.pick({
    module_ref: true,
    course_ref: true,
    student_ref: true,
    enrollment_ref: true,
    lesson_ref: true,
    lesson_type: true,
    org_ref: true,
    last_position_seconds: true,
    duration_seconds: true,
  });

export const UpdateLessonProgressRequestSchema =
  LessonProgressResponseSchema.pick({
    status: true,
    last_activity_at: true,
    last_position_seconds: true,
    duration_seconds: true,
    completed_at: true,
  }).partial();

export const DeleteLessonProgressRequestSchema =
  LessonProgressResponseSchema.pick({
    progress_id: true,
  });

export type LessonProgressResponseSchemaType = z.infer<
  typeof LessonProgressResponseSchema
>;
export type CreateLessonProgressRequestSchemaType = z.infer<
  typeof CreateLessonProgressRequestSchema
>;
export type UpdateLessonProgressRequestSchemaType = z.infer<
  typeof UpdateLessonProgressRequestSchema
>;
export type DeleteLessonProgressRequestSchemaType = z.infer<
  typeof DeleteLessonProgressRequestSchema
>;
export type LessonProgressStatusSchemaType = z.infer<
  typeof LessonProgressStatusSchema
>;
