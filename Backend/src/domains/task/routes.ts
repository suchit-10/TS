import { Router ,Request ,Response ,NextFunction} from 'express';
import { authGuard } from '../../middleware/jwt';
import { validate } from '../../middleware/validate';
import { asyncHandler, HttpError } from '../../utils/error';
import { TaskCreateDTO, TaskIdDTO, TaskListDTO, TaskUpdateDTO } from './dto';
import { listTasks, getTask, createTask, updateTask, deleteTask, toggleTask } from './controller';


const router = Router();
router.use(authGuard);


router.get('/', validate(TaskListDTO), asyncHandler(listTasks));
router.post('/', validate(TaskCreateDTO), asyncHandler(createTask));
router.get('/:id', validate(TaskIdDTO), asyncHandler(getTask));
router.patch('/:id', validate(TaskUpdateDTO), asyncHandler(updateTask));
router.delete('/:id', validate(TaskIdDTO), asyncHandler(deleteTask));
router.patch('/:id/toggle', validate(TaskIdDTO), asyncHandler(toggleTask));


router.use(
  (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof HttpError) {
      return res.status(err.status).json({ message: err.message, details: err.details });
    }
    console.error('[tasks] unhandled', err);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
);

export default router;