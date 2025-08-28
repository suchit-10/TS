import { Request, Response } from 'express';
import * as jwt from 'jsonwebtoken';
import { User } from '../users/model';
import { HttpError } from '../../utils/error';


export const signup = async (req: Request, res: Response) => {
const { name, email, password } = (req as any).parsed.body;
const exists = await User.findOne({ email });
if (exists) throw new HttpError(409, 'Email already in use');
const user = await User.create({ name, email, password });
res.status(201).json({ id: user.id, name: user.name, email: user.email });
};


export const signin = async (req: Request, res: Response) => {
const { email, password } = (req as any).parsed.body;
const user = await User.findOne({ email });
if (!user) throw new HttpError(401, 'Invalid credentials');
const ok = await user.comparePassword(password);
if (!ok) throw new HttpError(401, 'Invalid credentials');
const payload = { id: user.id, email: user.email };
const secret = process.env.JWT_SECRET || 'default_secret';
const expiresIn = '1h';
const token = jwt.sign(payload, secret as jwt.Secret, { expiresIn});
res.json({ token });
};