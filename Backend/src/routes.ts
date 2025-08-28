import { Router } from 'express';
import authRoutes from './domains/auth/routes';
import taskRoutes from './domains/task/routes';


const router = Router();
router.use('/auth', authRoutes);
router.use('/tasks', taskRoutes);
export default router;