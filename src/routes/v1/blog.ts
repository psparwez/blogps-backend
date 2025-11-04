/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */

/**
 * Node Modules
 */
import { Router } from 'express';
import multer from 'multer';

/**
 *  Middlewares
 */
import validationError from '@/middlewares/validationError';
import authenticate from '@/middlewares/authenticate';
import authorize from '@/middlewares/authorize';
import uploadBlogBanner from '@/middlewares/uploadBlogBanner';

/**
 * Controllers
 */
import createBlog from '@/controllers/v1/blog/createBlog';
import getAllBlogs from '@/controllers/v1/blog/getAllBlogs';
import getBlogsByUser from '@/controllers/v1/blog/getBlogsByUser';
import getBlogBySlug from '@/controllers/v1/blog/getBlogBySlug';
import updateBlog from '@/controllers/v1/blog/updateBlog';
import deleteBlog from '@/controllers/v1/blog/deleteBlog';

/**
 * Validators
 */
import {
  createBlogValidation,
  getAllBlogsValidation,
  getBlogBySlugValidation,
  getBlogByUserIdValidation,
  updateBlogValidation,
} from '@/validators/blog';

const upload = multer();

const router = Router();

router.post(
  '/',
  authenticate,
  authorize(['admin']),
  upload.single('banner_image'),
  createBlogValidation,
  validationError,
  uploadBlogBanner('post'),
  createBlog,
);

router.get(
  '/',
  authenticate,
  authorize(['admin', 'user']),
  getAllBlogsValidation,
  validationError,
  getAllBlogs,
);

router.get(
  '/user/:userId',
  authenticate,
  authorize(['admin', 'user']),
  getBlogByUserIdValidation,
  validationError,
  getBlogsByUser,
);

router.get(
  '/:slug',
  authenticate,
  authorize(['admin', 'user']),
  getBlogBySlugValidation,
  validationError,
  getBlogBySlug,
);
router.put(
  '/:blogId',
  authenticate,
  authorize(['admin']),
  updateBlogValidation,
  upload.single('banner_image'),
  validationError,
  uploadBlogBanner('put'),
  updateBlog,
);
router.delete('/:blogId', authenticate, authorize(['admin']), deleteBlog);

export default router;
