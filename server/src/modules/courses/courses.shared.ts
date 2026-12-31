import { z } from "@hono/zod-openapi";

export const COURSE_CATEGORY_DESCRIPTION =
  "Course categories can only be selected through the list of currently existing categories created by that particular organization";

export const COURSE_SLUG_URL_DESCRIPTION =
  "Slug is kept for URL-building purposes (e.g. https://morrow.com/dashboard/courses/:course-slug/lessons/:lesson-slug)";

export const LESSON_TYPE_DESCRIPTION =
  "Lessons can be in text, video, or audio - presented as articles, videos, or podcasts";

export const orderIndexSchema = (description: string) =>
  z.number().int().min(0).openapi({ description });
