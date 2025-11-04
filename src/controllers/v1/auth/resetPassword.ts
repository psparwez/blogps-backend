/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */

/**
 * Models
 */
import User from '@/models/user';

/**
 * Types
 */
import { TokenExpiredError, JsonWebTokenError } from 'jsonwebtoken';
import type { Request, Response } from 'express';
import { verifyPasswordResetToken, type ResetLinkPayload } from '@/lib/jwt';
import type { IUser } from '@/models/user';
import { logger } from '@/lib/winston';
import nodemailerTransport from '@/lib/nodemailer';
import { passResetInfoTemplate } from '@/mailTemplates/passResetInfo';
import config from '@/config';

type RequestQuery = { token: string };
type RequestBody = Pick<IUser, 'password'>;

const resetPassword = async (req: Request, res: Response): Promise<void> => {
  const { token } = req.query as RequestQuery;
  const { password } = req.body as RequestBody;

  try {
    const { email } = verifyPasswordResetToken(token) as ResetLinkPayload;

    const user = await User.findOne({ email })
      .select('password passwordResetToken userName')
      .exec();

    if (!user) {
      res.status(404).json({
        code: 'NotFound',
        message: 'User not found',
      });
      return;
    }

    if (!user.passwordResetToken) {
      res.status(404).json({
        code: 'TokenNotFound',
        message: 'This token is already used',
      });
      return;
    }

    user.password = password;
    user.passwordResetToken = null;
    await user.save();

    res.sendStatus(204);

    await nodemailerTransport.sendMail({
      from: `"BlogPS" <${config.SMTP_EMAIL_FROM}>`,
      to: email,
      subject: 'Password successfully reset',
      html: passResetInfoTemplate({
        name: user.firstName,
      }),
    });

    res.sendStatus(204);
  } catch (error) {
    if (error instanceof TokenExpiredError) {
      res.status(401).json({
        code: 'ResetTokenExpired',
        message: 'Your password reset token has been expired',
      });
      return;
    }
    if (error instanceof JsonWebTokenError) {
      res.status(401).json({
        code: 'ResetTokenError',
        message: 'Invalid reset password ',
      });
      return;
    }

    res.status(500).json({
      code: 'ServerError',
      message: 'Internal server error',
      error: error,
    });

    logger.error('Error during reseting password', error);
  }
};

export default resetPassword;
