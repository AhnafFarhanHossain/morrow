import Mongoose, { Schema, Document } from "mongoose";

export interface IOrganization extends Document {
  id: string;
  name: string;
  created_by: Mongoose.Schema.Types.ObjectId;
  avatar_key: string;
  bio: string;
  created_at: Date;
  updated_at: Date;
}

const Organization = new Schema<IOrganization>({
  name: { type: String, required: true },
  created_by: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  avatar_key: { type: String, default: null },
  bio: { type: String, default: null },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
});

const OrganizationModel = Mongoose.model<IOrganization>(
  "Organization",
  Organization,
);

export default OrganizationModel;
