/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */

/**
 * Node Modules
 */
import { Router } from 'express';

/**
 * Controllers
 */
import getCurrentUser from '@/controllers/v1/user/getCurrentUser';
import updateCurrentUser from '@/controllers/v1/user/updateCurrentUser';
import deleteCurrentUser from '@/controllers/v1/user/deleteCurrentUser';
import getAllUser from '@/controllers/v1/user/getAllUser';
import getUser from '@/controllers/v1/user/getUser';
import deleteUser from '@/controllers/v1/user/deleteUser';

/**
 *  Middlewares
 */
import validationError from '@/middlewares/validationError';
import authenticate from '@/middlewares/authenticate';
import authorize from '@/middlewares/authorize';

/**
 * Validators
 */
import {
  getAllUsersValidation,
  getSingleUserValidation,
  UpdateValidation,
} from '@/validators/user';

const router = Router();

router.get(
  '/current',
  authenticate,
  authorize(['admin', 'user']),
  getCurrentUser,
);

router.put(
  '/current',
  authenticate,
  authorize(['admin', 'user']),
  UpdateValidation,
  validationError,
  updateCurrentUser,
);

router.delete(
  '/current',
  authenticate,
  authorize(['admin', 'user']),
  deleteCurrentUser,
);

router.get(
  '/',
  authenticate,
  authorize(['admin']),
  getAllUsersValidation,
  validationError,
  getAllUser,
);

router.get(
  '/:userId',
  authenticate,
  authorize(['admin']),
  getSingleUserValidation,
  validationError,
  getUser,
);

router.delete(
  '/:userId',
  authenticate,
  authorize(['admin']),
  getSingleUserValidation,
  validationError,
  deleteUser,
);

export default router;
