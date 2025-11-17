import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { listNotes, createNote, getNote, updateNote, deleteNote } from '../controllers/noteController.js';

const router = Router();

router.use(authRequired);

router.get('/', listNotes);
router.post('/', createNote);
router.get('/:id', getNote);
router.put('/:id', updateNote);
router.patch('/:id', updateNote);
router.delete('/:id', deleteNote);

export default router;