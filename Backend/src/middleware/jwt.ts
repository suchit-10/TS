import type { Request, Response, NextFunction } from 'express';
import * as jwt from 'jsonwebtoken';


export interface JWTPayload { sub: string; email: string; }


export function authGuard(req: Request, res: Response, next: NextFunction) {
const header = req.headers.authorization;
if (!header?.startsWith('Bearer ')) return res.status(401).json({ message: 'Missing token' });
    const token = header.slice(7);
try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as JWTPayload;
    (req as any).user = payload; 
    next();
    } 
catch (e) {
    return res.status(401).json({ message: 'Invalid or expired token' });
    }
}