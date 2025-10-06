import { Router } from 'express';
import { requireAuth, requireRole } from '../middleware/auth';
import { addComment, listComments, updateComment, deleteComment } from '../controllers/commentController';
const router = Router();

router.post('/:submissionId', requireAuth, addComment);
router.get('/:submissionId', requireAuth, listComments);
router.patch('/:id', requireAuth, updateComment);
router.delete('/:id', requireAuth, deleteComment);

export default router;
