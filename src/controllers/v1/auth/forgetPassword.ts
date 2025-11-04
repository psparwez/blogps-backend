/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */

/**
 * Custom modules
 */
import { generatePasswordResetToken } from '@/lib/jwt';
import { logger } from '@/lib/winston';
import config from '@/config';
import nodemailerTransport from '@/lib/nodemailer';

/**
 * Models
 */
import User from '@/models/user';

/**
 * Types
 */
import type { Request, Response } from 'express';
import type { IUser } from '@/models/user';
import { resetLinkTemplate } from '@/mailTemplates/resetLink';

type RequestBody = Pick<IUser, 'email'>;

const forgetPassword = async (req: Request, res: Response): Promise<void> => {
  const { email } = req.body as RequestBody;

  try {
    const passwordResetToken = generatePasswordResetToken({ email });

    const user = await User.findOne({ email })
      .select('username passwordResetToken')
      .exec();

    if (!user) {
      res.status(404).json({
        code: 'NotFound',
        message: 'User not found',
      });
      return;
    }
    user.passwordResetToken = passwordResetToken;
    await user.save();
    // Send the reset token to user email

    await nodemailerTransport.sendMail({
      from: `"BlogPS" <${config.SMTP_EMAIL_FROM}>`,
      to: email,
      subject: 'Password Reset Request',
      html: resetLinkTemplate({
        name: user?.firstName,
        resetLink: `${config.CLIENT_ORIGIN}/reset-password?token=${passwordResetToken}`,
      }),
    });

    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({
      code: 'ServerError',
      message: 'Internal server error',
      error: error,
    });

    logger.error('Error during sending reset link to email', error);
  }
};

export default forgetPassword;
