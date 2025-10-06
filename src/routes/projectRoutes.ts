import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { createProject, listProjects, addMember, removeMember } from '../controllers/projectController';
const router = Router();

router.post('/', requireAuth, createProject);
router.get('/', requireAuth, listProjects);
router.post('/:id/members', requireAuth, addMember);
router.delete('/:id/members/:userId', requireAuth, removeMember);

export default router;
