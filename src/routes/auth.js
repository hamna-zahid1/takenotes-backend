import { Router } from 'express';
import { signup, signin, profile } from '../controllers/authController.js';
import { authRequired } from '../middleware/auth.js';

const router = Router();

router.post('/signup', signup);
router.post('/signin', signin);
router.get('/profile', authRequired, profile);

export default router;