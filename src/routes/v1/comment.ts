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
import commentBlog from '@/controllers/v1/comment/commentBlog';
import getCommentsByBlog from '@/controllers/v1/comment/getCommentsByBlog';
import deleteComment from '@/controllers/v1/comment/deleteComment';
import replyToComment from '@/controllers/v1/comment/replyToComment';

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
  createCommentBlogValidation,
  deleteCommentValidation,
  getCommentsByBlogValidation,
} from '@/validators/comment';

const router = Router();

router.post(
  '/blog/:blogId',
  authenticate,
  authorize(['admin', 'user']),
  createCommentBlogValidation,
  validationError,
  commentBlog,
);

router.get(
  '/blog/:blogId',
  authenticate,
  authorize(['admin', 'user']),
  getCommentsByBlogValidation,
  validationError,
  getCommentsByBlog,
);

router.delete(
  '/:commentId',
  authenticate,
  authorize(['admin', 'user']),
  deleteCommentValidation,
  validationError,
  deleteComment,
);

router.post(
  '/reply/:commentId',
  authenticate,
  authorize(['admin', 'user']),
  createCommentBlogValidation,
  validationError,
  replyToComment,
);

export default router;
