import { Router } from 'express';
import { getAllUsersController, createMockUserController } from '@/controllers';
import { getAllAuthorsController, createAuthorsController } from '@/controllers';

const router = Router();

router.get('/users', getAllUsersController);
router.post('/users', createMockUserController);

router.get('/author', getAllAuthorsController);
router.post('/author', createAuthorsController);

export default router;
