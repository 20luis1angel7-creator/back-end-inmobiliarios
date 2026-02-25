import { Router } from 'express';
import { propertyController } from '../controllers/property.controller';

const router = Router();

router.get('/', propertyController.getAll);
router.post('/', propertyController.create);
router.put('/:id', propertyController.update);
router.patch('/:id/status', propertyController.patchStatus);

export default router;
