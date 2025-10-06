import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { createSubmission, listByProject, getSubmission, updateStatus, deleteSubmission } from '../controllers/submissionController';
const router = Router();

router.post('/', requireAuth, createSubmission);
router.get('/project/:id', requireAuth, listByProject);
router.get('/:id', requireAuth, getSubmission);
router.patch('/:id/status', requireAuth, updateStatus);
router.delete('/:id', requireAuth, deleteSubmission);

export default router;
