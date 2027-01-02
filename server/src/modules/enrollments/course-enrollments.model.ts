import Mongoose, { Schema, Document } from "mongoose";

export interface ICourseEnrollment extends Document {
  id: string;
  student_ref: Mongoose.Schema.Types.ObjectId;
  course_ref: Mongoose.Schema.Types.ObjectId;
  org_ref: Mongoose.Schema.Types.ObjectId;
  enrolled_at: Date;
  status: "active" | "completed" | "dropped";
  last_activity_at: Date;
  course_completion_progress: number;
  completed_at?: Date | null;
}

const CourseEnrollment = new Schema<ICourseEnrollment>({
  student_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  course_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  org_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "Organization",
    required: true,
  },
  enrolled_at: { type: Date, default: Date.now },
  status: {
    type: String,
    required: true,
    enum: ["active", "completed", "dropped"],
  },
  last_activity_at: { type: Date, default: Date.now },
  course_completion_progress: {
    type: Number,
    required: true,
    default: 0,
    min: 0,
    max: 100,
  },
  completed_at: { type: Date, default: null },
});

const CourseEnrollmentModel = Mongoose.model<ICourseEnrollment>(
  "CourseEnrollment",
  CourseEnrollment,
);

export default CourseEnrollmentModel;
