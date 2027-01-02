import mongoose from "mongoose";
import Mongoose, { Schema, Document } from "mongoose";

export interface IMembershipRequest extends Document {
  id: string;
  created_by: Mongoose.Schema.Types.ObjectId; // user_id of the user who created the membership request
  status: "accepted" | "rejected" | "pending"; // status of the membership request
  reviewer: Mongoose.Schema.Types.ObjectId; // user_id of the user who reviewed the membership request
  reviewed_at: Date;
  membership_ref?: Mongoose.Schema.Types.ObjectId; // membership_id of the membership created after the membership request is accepted
  created_at: Date;
  updated_at: Date;
  org_ref: Mongoose.Schema.Types.ObjectId; // org_id of the organization for which the membership request is created
}

const MembershipRequest = new Schema<IMembershipRequest>({
  created_by: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  status: {
    type: String,
    required: true,
    enum: ["accepted", "rejected", "pending"],
  },
  reviewer: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: false,
  },
  reviewed_at: { type: Date, required: false },
  membership_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "Membership",
    required: false,
  },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now },
  org_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "Organization",
    required: true,
  },
});

const MembershipRequestModel = Mongoose.model<IMembershipRequest>(
  "MembershipRequest",
  MembershipRequest,
);
export default MembershipRequestModel;
