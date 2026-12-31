/*

these schemas are just for internal-server API request and response validation. They are not meant to define the database schema. The database schema is defined in the {@file://course-enrollments.model.ts} file. 

peace - ahnaf

*/

import { z } from "@hono/zod-openapi";
import { objectIdSchema } from "../../shared/schemas/common";

export const CourseEnrollmentStatusSchema = z.enum([
  "active",
  "completed",
  "dropped",
]);

export const CourseEnrollmentResponseSchema = z.object({
  enrollment_id: objectIdSchema("enrollment_id", "Course enrollment's ID"),
  student_ref: objectIdSchema(
    "student_ref",
    "Student user enrolled in the course",
  ),
  course_ref: objectIdSchema("course_ref", "Course the student is enrolled in"),
  org_ref: objectIdSchema("org_ref", "Organization this enrollment belongs to"),
  enrolled_at: z.iso
    .datetime()
    .openapi({ description: "When the student enrolled in the course" }),
  status: CourseEnrollmentStatusSchema.openapi({
    description: "Current enrollment status",
  }),
  last_activity_at: z.iso.datetime().openapi({
    description:
      "Last activity can be recorded to track student's activity in the last few days. Later, reminders/notifications can be sent warning about inactivity",
  }),
  course_completion_progress: z
    .number()
    .min(0)
    .max(100)
    .openapi({
      description:
        'Course completion percentage can be calculated and updated directly in this document, instead of storing it in "lesson_progress"',
    }),
  completed_at: z.iso
    .datetime()
    .nullable()
    .openapi({ description: "When the student completed the course" }),
});

export const CreateCourseEnrollmentRequestSchema =
  CourseEnrollmentResponseSchema.pick({
    student_ref: true,
    course_ref: true,
    org_ref: true,
  });

export const UpdateCourseEnrollmentRequestSchema =
  CourseEnrollmentResponseSchema.pick({
    status: true,
    last_activity_at: true,
    course_completion_progress: true,
    completed_at: true,
  }).partial();

export const DeleteCourseEnrollmentRequestSchema =
  CourseEnrollmentResponseSchema.pick({
    enrollment_id: true,
  });

export type CourseEnrollmentResponseSchemaType = z.infer<
  typeof CourseEnrollmentResponseSchema
>;
export type CreateCourseEnrollmentRequestSchemaType = z.infer<
  typeof CreateCourseEnrollmentRequestSchema
>;
export type UpdateCourseEnrollmentRequestSchemaType = z.infer<
  typeof UpdateCourseEnrollmentRequestSchema
>;
export type DeleteCourseEnrollmentRequestSchemaType = z.infer<
  typeof DeleteCourseEnrollmentRequestSchema
>;
export type CourseEnrollmentStatusSchemaType = z.infer<
  typeof CourseEnrollmentStatusSchema
>;
