import { Request, Response } from 'express';
import { Task } from './model';
import { HttpError } from '../../utils/error'

export const listTasks = async (req: Request, res: Response) => {
  const { page = 1, limit = 10 } = (req as any).parsed.query;
  const skip = (page - 1) * limit;
  const userId = (req as any).user.id;
  const filter = { createdBy: userId };

  const [items, total] = await Promise.all([
    Task.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Task.countDocuments(filter)
  ]);

  res.json({ items, page, limit, total });
};

export const getTask = async (req: Request, res: Response) => {
const { id } = (req as any).parsed.params;
const userId = (req as any).user.id;
const task = await Task.findOne({ _id: id, createdBy: userId });
if (!task) throw new HttpError(404, 'Task not found');
res.json(task);
};

export const createTask = async (req: Request, res: Response) => {
const { body } = (req as any).parsed;
const userId = (req as any).user.id;
const task = await Task.create({ ...body, createdBy: userId });
res.status(201).json(task);
};

export const updateTask = async (req: Request, res: Response) => {
const { id } = (req as any).parsed.params;
const { body } = (req as any).parsed;
const userId = (req as any).user.id;
const task = await Task.findOneAndUpdate({ _id: id, createdBy: userId }, body, { new: true });
if (!task) throw new HttpError(404, 'Task not found');
res.json(task);
};

export const deleteTask = async (req: Request, res: Response) => {
const { id } = (req as any).parsed.params;
const userId = (req as any).user.id;
const task = await Task.findOneAndDelete({ _id: id, createdBy: userId });
if (!task) throw new HttpError(404, 'Task not found');
res.status(204).send();
};

export const toggleTask = async (req: Request, res: Response) => {
const { id } = (req as any).parsed.params;
const userId = (req as any).user.id;
const task = await Task.findOne({ _id: id, createdBy: userId });
if (!task) throw new HttpError(404, 'Task not found');
const order = ['TODO', 'IN_PROGRESS', 'DONE'] as const;
const next = order[(order.indexOf(task.status as any) + 1) % order.length];
task.status = next as any;
await task.save();
res.json(task);
};