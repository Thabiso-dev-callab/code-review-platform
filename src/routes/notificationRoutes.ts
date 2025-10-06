import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { listNotifications } from '../controllers/notificationController';
const router = Router();

router.get('/', requireAuth, listNotifications);

export default router;
