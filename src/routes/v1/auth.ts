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
import register from '@/controllers/v1/auth/register';
import login from '@/controllers/v1/auth/login';
import refreshToken from '@/controllers/v1/auth/refreshToken';
import forgetPassword from '@/controllers/v1/auth/forgetPassword';
import logout from '@/controllers/v1/auth/logout';

/**
 *  Middlewares
 */
import validationError from '@/middlewares/validationError';
import authenticate from '@/middlewares/authenticate';

/**
 * Validators
 */
import {
  forgetPasswordValidation,
  loginValidation,
  refreshTokenValidation,
  registerValidation,
  resetPasswordValidation,
} from '@/validators/auth';

/**
 * Custom modules
 */
import expressRateLimit from '@/lib/express-rate-limit';
import resetPassword from '@/controllers/v1/auth/resetPassword';

const router = Router();

router.use(expressRateLimit('auth'));
router.post('/register', registerValidation(), validationError, register);
router.post('/login', loginValidation(), validationError, login);
router.post(
  '/refresh-token',
  refreshTokenValidation(),
  validationError,
  refreshToken,
);
router.post(
  '/forget-password',
  authenticate,
  forgetPasswordValidation(),
  validationError,
  forgetPassword,
);
router.post(
  '/reset-password',
  authenticate,
  resetPasswordValidation(),
  validationError,
  resetPassword,
);
router.post('/logout', authenticate, logout);

export default router;
