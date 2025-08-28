import { Router ,Request ,Response ,NextFunction} from 'express';
import { validate } from '../../middleware/validate';
import { asyncHandler, HttpError } from '../../utils/error';
import { SignInDTO, SignUpDTO } from './dto';
import { signin, signup } from './controller';


const router = Router();


router.post('/signup', validate(SignUpDTO), asyncHandler(signup));
router.post('/signin', validate(SignInDTO), asyncHandler(signin));


router.use(
    (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
if (err instanceof HttpError) return res.status(err.status).json({ message: err.message, details: err.details });
console.error('[auth] unhandled', err);
return res.status(500).json({ message: 'Internal Server Error' });
});


export default router;