import { Types } from "mongoose";
import { connectToDatabase } from "../../config/db";
import UserModel from "./users.model";

export type CreateUserInput = {
  name: string;
  email: string;
  password: string;
  avatar_key?: string;
  bio?: string;
};

export class DuplicateEmailError extends Error {
  constructor() {
    super("Email already in use");
    this.name = "DuplicateEmailError";
  }
}

export async function createUser(input: CreateUserInput) {
  const normalizedEmail = input.email.trim().toLowerCase();
  const passHash = await Bun.password.hash(input.password);

  await connectToDatabase();

  try {
    const user = await UserModel.create({
      name: input.name.trim(),
      email: normalizedEmail,
      pass_hash: passHash,
      avatar_key: input.avatar_key,
      bio: input.bio,
    });

    return {
      user_id: String(user._id),
      name: user.name,
      email: user.email,
      avatar_key: user.avatar_key ?? null,
      bio: user.bio ?? null,
      status: user.status,
      created_at: user.created_at.toISOString(),
      updated_at: user.updated_at.toISOString(),
    };
  } catch (err: unknown) {
    if (
      typeof err === "object" &&
      err !== null &&
      "code" in err &&
      (err as { code?: number }).code === 11000
    ) {
      throw new DuplicateEmailError();
    }
    throw err;
  }
}

export async function deleteUser(userId: string) {
  const mongoId = new Types.ObjectId(userId);

  await connectToDatabase();

  const result = await UserModel.deleteOne({ _id: mongoId });

  if (result.deletedCount === 0) {
    throw new Error("User not found");
  }

  return result.acknowledged;
}
