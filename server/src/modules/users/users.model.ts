import Mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  id: string;
  name: string;
  email: string;
  pass_hash: string;
  email_verified_at: Date;
  avatar_key: string;
  bio: string;
  created_at: Date;
  updated_at: Date;
  status: "active" | "inactive" | "deactivated" | "suspended" | "unverified";
  pass_changed_at: Date;
  last_login: Date;
}

const User = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  pass_hash: { type: String, required: true },
  email_verified_at: { type: Date, default: null },
  avatar_key: { type: String, default: null },
  bio: { type: String, default: null },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
  pass_changed_at: { type: Date, default: null },
  last_login: { type: Date, default: null },
});

const UserModel = Mongoose.model<IUser>("User", User);

export default UserModel;