import Mongoose, { Schema, Document } from "mongoose";

export interface ICourseCategory extends Document {
  id: string;
  name: string;
  org_ref: Mongoose.Schema.Types.ObjectId;
  created_by: Mongoose.Schema.Types.ObjectId;
  description: string;
  created_at: Date;
  updated_at: Date;
  slug: string;
}

const CourseCategory = new Schema<ICourseCategory>({
  name: { type: String, required: true },
  org_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "Organization",
    required: true,
  },
  created_by: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  description: { type: String, required: true },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
  slug: { type: String, required: true },
});

const CourseCategoryModel = Mongoose.model<ICourseCategory>(
  "CourseCategory",
  CourseCategory,
);

export default CourseCategoryModel;
