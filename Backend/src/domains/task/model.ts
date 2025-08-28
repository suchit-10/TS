import mongoose, { Schema, Document, Types } from 'mongoose';


export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE';
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH';


export interface ITask extends Document {
title: string;
description?: string;
status: TaskStatus;
priority: TaskPriority;
dueDate?: Date;
tags: string[];
createdBy: Types.ObjectId;
}


const TaskSchema = new Schema<ITask>({
title: { type: String, required: true, trim: true },
description: { type: String },
status: { type: String, enum: ['TODO', 'IN_PROGRESS', 'DONE'], default: 'TODO' },
priority: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH'], default: 'MEDIUM' },
dueDate: { type: Date },
tags: { type: [String], default: [] },
createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });


export const Task = mongoose.model<ITask>('Task', TaskSchema);