import Mongoose, { Schema, Document } from "mongoose";

export interface ICourseLesson extends Document {
  id: string;
  title: string;
  description: string;
  created_by: Mongoose.Schema.Types.ObjectId;
  lesson_type: "article" | "podcast" | "video";
  course_ref: Mongoose.Schema.Types.ObjectId;
  module_ref: Mongoose.Schema.Types.ObjectId;
  created_at: Date;
  org_ref: Mongoose.Schema.Types.ObjectId;
  lesson_key: string;
  slug: string;
  lesson_index: number;
}

const CourseLesson = new Schema<ICourseLesson>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  created_by: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  lesson_type: {
    type: String,
    required: true,
    enum: ["article", "podcast", "video"],
  },
  course_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  module_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "CourseModule",
    required: true,
  },
  created_at: { type: Date, default: Date.now },
  org_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "Organization",
    required: true,
  },
  lesson_key: { type: String, required: true },
  slug: { type: String, required: true },
  lesson_index: { type: Number, required: true },
});

const CourseLessonModel = Mongoose.model<ICourseLesson>(
  "CourseLesson",
  CourseLesson,
);

export default CourseLessonModel;
