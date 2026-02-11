import mongoose from "mongoose";

export enum Role {
  ADMIN = "admin",
  STUDENT = "student"
}

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    department: String,
    password: { type: String, required: true },
    role: { type: String, enum: Object.values(Role), required: true }
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
