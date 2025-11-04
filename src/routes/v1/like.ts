/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */

/**
 * Node Modules
 */
import { Router } from 'express';

/**
 *  Conrtoller
 */
import likeBlog from '@/controllers/v1/like/likeBlog';
import unlikeBlog from '@/controllers/v1/like/unlikeBlog';

/**
 *  Middlewares
 */
import validationError from '@/middlewares/validationError';
import authenticate from '@/middlewares/authenticate';
import authorize from '@/middlewares/authorize';

/**
 * Validators
 */

import { likesBlogValidation } from '@/validators/like';

const router = Router();

router.post(
  '/blog/:blogId',
  authenticate,
  authorize(['admin', 'user']),
  likesBlogValidation,
  validationError,
  likeBlog,
);

router.delete(
  '/blog/:blogId',
  authenticate,
  authorize(['admin', 'user']),
  likesBlogValidation,
  validationError,
  unlikeBlog,
);

export default router;
