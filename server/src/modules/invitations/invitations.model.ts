import Mongoose, { Schema, Document } from "mongoose";

export interface IOrganization extends Document {
  id: string;
  max_uses: number;
  created_by: Mongoose.Schema.Types.ObjectId;
  inv_token_hash: string;
  org_ref: Mongoose.Schema.Types.ObjectId;
  invited_role: "instructor" | "student" | "admin"; // admin role can only be invited by the owner of the organization; instructor and student roles can be invited by the owner or admin of the organization
  expires_at: Date;
  revoked_at?: Date;
  status: "active" | "revoked" | "expired";
  created_at: Date;
  updated_at: Date;
}

const Invitation = new Schema<IOrganization>({
  max_uses: { type: Number, required: true },
  created_by: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  inv_token_hash: { type: String, required: true },
  org_ref: {
    type: Mongoose.Schema.Types.ObjectId,
    ref: "Organization",
    required: true,
  },
  invited_role: {
    type: String,
    required: true,
    enum: ["instructor", "student"],
  },
  expires_at: { type: Date, required: true },
  revoked_at: { type: Date }, // optional, only set when the invitation is revoked
  status: {
    type: String,
    required: true,
    enum: ["active", "revoked", "expired"],
  },
  created_at: { type: Date, required: true },
  updated_at: { type: Date, required: true },
});

const InvitationModel = Mongoose.model<IOrganization>("Invitation", Invitation);
export default InvitationModel;
