import Mongoose, { Schema, Document } from "mongoose";

export interface IOrganization extends Document {
  id: string;
  enrollee: Mongoose.Schema.Types.ObjectId; // user_id of enrolle
  org_ref: Mongoose.Schema.Types.ObjectId; // org_id of the organization
  role: "admin" | "instructor" | "student" | "owner"; // role of the enrollee in the organization; admin membership is created when the admin is signed up manually by the owner of the organization; owner membership is created when the organization is created
  created_at: Date; // date of joining
  inv_ref: Mongoose.Schema.Types.ObjectId; // invitation_id of the invitation used to join the organization
  status: "active" | "kicked" | "banned" | "paused";
  ban_reason?: string; // reason for banning the enrollee from the organization; only set when the status is "banned"
}

const Membership = new Schema<IOrganization>({
  enrollee: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  org_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "Organization",
    required: true,
  },
  role: {
    type: String,
    required: true,
    enum: ["admin", "instructor", "student", "owner"],
  },
  created_at: { type: Date, required: true },
  inv_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "Invitation",
    required: true,
  },
  status: {
    type: String,
    required: true,
    enum: ["active", "kicked", "banned", "paused"],
  },
  ban_reason: { type: String }, // reason for banning the enrollee from the organization; only set when the status is "banned"
});

const MembershipModel = Mongoose.model<IOrganization>("Membership", Membership);
export default MembershipModel;
