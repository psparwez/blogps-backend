/**
 * Node modules
 */
import { body, param } from 'express-validator';

export const createCommentBlogValidation = () => {
  return [
    param('blogId').isMongoId().withMessage('Invalid blog ID'),
    body('content').trim().notEmpty().withMessage('Content is required'),
    body('parentId').optional().isMongoId().withMessage('Invalid blog ID'),
  ];
};
export const getCommentsByBlogValidation = () => {
  return [param('blogId').isMongoId().withMessage('Invalid blog ID')];
};
export const deleteCommentValidation = () => {
  return [param('commentId').isMongoId().withMessage('Invalid comment ID')];
};
