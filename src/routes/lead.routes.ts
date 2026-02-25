import { Router } from 'express';
import { leadController } from '../controllers/lead.controller';

const router = Router();

router.get('/', leadController.getAll);
router.get('/:id', leadController.getById);
router.post('/', leadController.create);
router.post('/:id/interactions', leadController.addInteraction);
router.patch('/:id/status', leadController.patchStatus);

export default router;
