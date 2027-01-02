import Mongoose, { Schema, Document } from "mongoose";

export interface ICourseModule extends Document {
  id: string;
  name: string;
  module_index: number;
  created_by: Mongoose.Schema.Types.ObjectId;
  description: string;
  course_ref: Mongoose.Schema.Types.ObjectId;
  updated_at: Date;
  created_at: Date;
  org_ref: Mongoose.Schema.Types.ObjectId;
  status: "published" | "draft" | "private";
}

const CourseModule = new Schema<ICourseModule>({
  name: { type: String, required: true },
  module_index: { type: Number, required: true },
  created_by: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  description: { type: String, required: true },
  course_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  updated_at: { type: Date, default: Date.now },
  created_at: { type: Date, default: Date.now },
  org_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "Organization",
    required: true,
  },
  status: {
    type: String,
    required: true,
    enum: ["published", "draft", "private"],
  },
});

const CourseModuleModel = Mongoose.model<ICourseModule>(
  "CourseModule",
  CourseModule,
);

export default CourseModuleModel;
