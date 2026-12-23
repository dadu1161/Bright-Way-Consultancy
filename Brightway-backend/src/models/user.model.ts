import mongoose, { Schema, model, InferSchemaType } from "mongoose";

export const ROLES = ["student", "staff", "admin"] as const;
export type Role = (typeof ROLES)[number];

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    role: {
      type: String,
      enum: ROLES,
      default: "student",
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// 🔥 Auto infer type from schema (modern TS way)
export type UserType = InferSchemaType<typeof userSchema>;

const User =
  mongoose.models.User || model<UserType>("User", userSchema);

export default User;