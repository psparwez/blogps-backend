/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */

/**
 * Custom modules
 */
import config from '@/config';
import { logger } from '@/lib/winston';

/**
 * Models
 */
import Token from '@/models/token';

/**
 * Types
 */
import type { Request, Response } from 'express';

const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    const refreshtoken = req.cookies.refreshtoken as string;

    if (refreshtoken) {
      await Token.deleteOne({ token: refreshtoken });
      logger.info('User refresh token deleted successfully', {
        userId: req.userId,
        token: refreshtoken,
      });
    }

    res.clearCookie('refreshToken', {
      httpOnly: true,
      secure: config.NODE_ENV === 'production',
      sameSite: 'strict',
    });

    res.sendStatus(204);
    logger.info('User logged out successfully', { userId: req.userId });
  } catch (error) {
    res.status(500).json({
      code: 'ServerError',
      message: 'Internal server error',
      error: error,
    });
    logger.error('Error during logout', error);
  }
};

export default logout;
