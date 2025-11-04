/**
 * Node modules
 */
import { body, param, query } from 'express-validator';

export const createBlogValidation = () => {
  return [
    body('title')
      .trim()
      .notEmpty()
      .withMessage('Title is required')
      .isLength({ max: 180 })
      .withMessage('Title must be less than 180 characters'),
    body('content').trim().notEmpty().withMessage('Content is required'),
    body('status')
      .optional()
      .isIn(['draft', 'published'])
      .withMessage('Status must be one of the value , draft or published'),
  ];
};

export const getAllBlogsValidation = () => {
  return [
    query('limit')
      .optional()
      .isInt({ min: 1, max: 50 })
      .withMessage('limit must be between 1 to 50 '),
    query('offset')
      .optional()
      .isInt({ min: 0 })
      .withMessage('offset must be positive integer '),
  ];
};
export const getBlogByUserIdValidation = () => {
  return [
    param('userId').isMongoId().withMessage('Invalid user ID'),
    query('limit')
      .optional()
      .isInt({ min: 1, max: 50 })
      .withMessage('limit must be between 1 to 50 '),
    query('offset')
      .optional()
      .isInt({ min: 0 })
      .withMessage('offset must be positive integer '),
  ];
};
export const getBlogBySlugValidation = () => {
  return [param('slug').notEmpty().withMessage('Slug is required')];
};

export const updateBlogValidation = () => {
  return [
    param('blogId').isMongoId().withMessage('Invalid user ID'),
    body('title')
      .optional()
      .isLength({ max: 180 })
      .withMessage('Title must be less than 180 characters'),
    body('content'),
    body('status')
      .optional()
      .isIn(['draft', 'published'])
      .withMessage('Status must be one of the value , draft or published'),
  ];
};
