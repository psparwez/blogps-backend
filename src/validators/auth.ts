/**
 * Node modules
 */
import bcrypt from 'bcrypt';
import { body, cookie } from 'express-validator';

/**
 * Models
 */
import User from '@/models/user';

export const registerValidation = () => {
  return [
    body('email')
      .trim()
      .notEmpty()
      .withMessage('Email is required')
      .isLength({ max: 50 })
      .withMessage('Email must be less than 50 characters')
      .isEmail()
      .withMessage('Invalid email address')
      .custom(async (value) => {
        const userExists = await User.exists({ email: value });
        if (userExists) {
          throw new Error('User email already exists');
        }
      }),

    body('password')
      .notEmpty()
      .withMessage('Password is required')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters long'),

    body('role')
      .optional()
      .isString()
      .withMessage('Role must be a string')
      .isIn(['admin', 'user'])
      .withMessage('Role must be either admin or user'),
  ];
};
export const loginValidation = () => {
  return [
    body('email')
      .trim()
      .notEmpty()
      .withMessage('Email is required')
      .isLength({ max: 50 })
      .withMessage('Email must be less than 50 characters')
      .isEmail()
      .withMessage('Invalid email address')
      .custom(async (value) => {
        const userExists = await User.exists({ email: value });
        if (!userExists) {
          throw new Error('User email already exists');
        }
      }),

    body('password')
      .notEmpty()
      .withMessage('Password is required')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters long')
      .custom(async (value, { req }) => {
        const { email } = req.body as { email: string };

        const user = await User.findOne({ email })
          .select('password')
          .lean()
          .exec();

        if (!user) {
          throw new Error('User email or password is invalid');
        }

        const passwordMatch = await bcrypt.compare(value, user.password);

        if (!passwordMatch) {
          throw new Error('User email or password is invalid');
        }
      }),
  ];
};

export const refreshTokenValidation = () => {
  return [
    cookie('refreshToken')
      .notEmpty()
      .withMessage('Refresh token required')
      .isJWT()
      .withMessage('Invalid refresh token'),
  ];
};
export const forgetPasswordValidation = () => {
  return [
    body('email')
      .trim()
      .notEmpty()
      .withMessage('Email is required')
      .isEmail()
      .withMessage('Invalid email address')
      .custom(async (email) => {
        const userExists = await User.exists({ email }).exec();
        if (!userExists) {
          throw new Error('No user found with this email ');
        }
      }),
  ];
};
export const resetPasswordValidation = () => {
  return [
    body('password')
      .notEmpty()
      .withMessage('Password is required')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters long'),
  ];
};
