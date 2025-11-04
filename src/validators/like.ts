/**
 * Node modules
 */
import { body, param } from 'express-validator';

export const likesBlogValidation = () => {
  return [
    param('blogId').isMongoId().withMessage('Invalid blog ID'),
    body('userId')
      .notEmpty()
      .withMessage('User id is required')
      .isMongoId()
      .withMessage('Invalid user ID'),
  ];
};
