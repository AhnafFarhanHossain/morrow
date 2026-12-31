/*

these schemas are just for internal-server API request and response validation. They are not meant to define the database schema. The database schema is defined in the {@file://course-modules.model.ts} file. 

peace - ahnaf

*/

import { z } from "@hono/zod-openapi";
import { objectIdSchema } from "../../shared/schemas/common";
import { orderIndexSchema } from "./courses.shared";

export const CourseModuleStatusSchema = z.enum([
  "published",
  "draft",
  "private",
]);

export const CourseModuleResponseSchema = z.object({
  module_id: objectIdSchema("module_id", "Course module's ID"),
  name: z
    .string()
    .min(1, "Module name is required")
    .openapi({ description: "Course module's name" }),
  module_index: orderIndexSchema(
    'Module Index is the position of the module (e.g a module can be the "third" module in a course)',
  ),
  created_by: objectIdSchema("created_by", "User who created the module"),
  description: z
    .string()
    .openapi({ description: "Course module's description" }),
  course_ref: objectIdSchema("course_ref", "Course this module belongs to"),
  updated_at: z.iso
    .datetime()
    .openapi({ description: "When the module was last updated" }),
  created_at: z.iso
    .datetime()
    .openapi({ description: "When the module was created" }),
  org_ref: objectIdSchema("org_ref", "Organization this module belongs to"),
  status: CourseModuleStatusSchema.openapi({
    description: "Current course module status",
  }),
});

export const CreateCourseModuleRequestSchema = CourseModuleResponseSchema.omit({
  module_id: true,
  created_by: true,
  updated_at: true,
  created_at: true,
});

export const UpdateCourseModuleRequestSchema =
  CreateCourseModuleRequestSchema.omit({
    course_ref: true,
    org_ref: true,
  }).partial();

export const DeleteCourseModuleRequestSchema = CourseModuleResponseSchema.pick({
  module_id: true,
});

export type CourseModuleResponseSchemaType = z.infer<
  typeof CourseModuleResponseSchema
>;
export type CreateCourseModuleRequestSchemaType = z.infer<
  typeof CreateCourseModuleRequestSchema
>;
export type UpdateCourseModuleRequestSchemaType = z.infer<
  typeof UpdateCourseModuleRequestSchema
>;
export type DeleteCourseModuleRequestSchemaType = z.infer<
  typeof DeleteCourseModuleRequestSchema
>;
export type CourseModuleStatusSchemaType = z.infer<
  typeof CourseModuleStatusSchema
>;
