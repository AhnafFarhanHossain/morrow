import Mongoose, { Schema, Document } from "mongoose";

export interface ILessonProgress extends Document {
  id: string;
  module_ref: Mongoose.Schema.Types.ObjectId;
  course_ref: Mongoose.Schema.Types.ObjectId;
  student_ref: Mongoose.Schema.Types.ObjectId;
  enrollment_ref: Mongoose.Schema.Types.ObjectId;
  lesson_ref: Mongoose.Schema.Types.ObjectId;
  status: "in_progress" | "completed";
  last_activity_at?: Date;
  lesson_started_at: Date;
  lesson_type: "article" | "podcast" | "video";
  last_position_seconds?: number;
  duration_seconds?: number;
  org_ref: Mongoose.Schema.Types.ObjectId;
  completed_at?: Date;
}

const LessonProgress = new Schema<ILessonProgress>({
  module_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "CourseModule",
    required: true,
  },
  course_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  student_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  enrollment_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "CourseEnrollment",
    required: true,
  },
  lesson_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "CourseLesson",
    required: true,
  },
  status: {
    type: String,
    required: true,
    enum: ["in_progress", "completed"],
  },
  last_activity_at: { type: Date, required: false },
  lesson_started_at: { type: Date, default: Date.now },
  lesson_type: {
    type: String,
    required: true,
    enum: ["article", "podcast", "video"],
  },
  last_position_seconds: { type: Number, required: false, min: 0 },
  duration_seconds: { type: Number, required: false, min: 0 },
  org_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "Organization",
    required: true,
  },
  completed_at: { type: Date, required: false },
});

const LessonProgressModel = Mongoose.model<ILessonProgress>(
  "LessonProgress",
  LessonProgress,
);

export default LessonProgressModel;
