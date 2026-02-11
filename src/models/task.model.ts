import mongoose from "mongoose";

export enum TaskStatus {
  PENDING = "pending",
  COMPLETED = "completed",
  OVERDUE = "overdue"
}

const taskSchema = new mongoose.Schema(
  {
    title: String,
    student: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: Object.values(TaskStatus), default: "pending" }
  },
  { timestamps: true }
);

export default mongoose.model("Task", taskSchema);
