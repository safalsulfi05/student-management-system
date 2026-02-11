import { Request, Response } from "express";
import Task from "../../models/task.model";

export const assignTask = async (req: any, res: Response) => {
    const { title, studentId, dueDate } = req.body;

    const task = await Task.create({
        title,
        student: studentId,
        dueDate
    });

    res.json(task);
};

export const getStudentTasks = async (req: any, res: Response) => {
    const tasks = await Task.find({ student: req.user.id });

    const updatedTasks = tasks.map(task => {
        if (task.status === "pending" && new Date() > task.dueDate) {
            return { ...task.toObject(), status: "overdue" };
        }
        return task;
    });

    res.json(updatedTasks);
};

export const markCompleted = async (req: any, res: Response) => {
    const task = await Task.findByIdAndUpdate(
        req.params.id,
        { status: "completed" },
        { new: true }
    );

    res.json(task);
};
