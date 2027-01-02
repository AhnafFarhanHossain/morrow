import Mongoose, { Schema, Document } from "mongoose";

export interface ICourse extends Document {
  id: string;
  title: string;
  description: string;
  org_ref: Mongoose.Schema.Types.ObjectId;
  instructor: Mongoose.Schema.Types.ObjectId[];
  thumbnail_key: string;
  category: Mongoose.Schema.Types.ObjectId;
  created_at: Date;
  updated_at: Date;
  status: "published" | "draft";
  featured?: boolean;
  published_at?: Date;
  created_by: Mongoose.Schema.Types.ObjectId;
  updated_by: Mongoose.Schema.Types.ObjectId;
  slug: string;
}

const Course = new Schema<ICourse>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  org_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "Organization",
    required: true,
  },
  instructor: [
    {
      type: Mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  ],
  thumbnail_key: { type: String, required: true },
  category: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "CourseCategory",
    required: true,
  },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
  status: {
    type: String,
    required: true,
    enum: ["published", "draft"],
  },
  featured: { type: Boolean, default: false },
  published_at: { type: Date, required: false },
  created_by: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  updated_by: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  slug: { type: String, required: true },
});

const CourseModel = Mongoose.model<ICourse>("Course", Course);

export default CourseModel;
