/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */

export type TemplateParams = {
  name?: string;
  resetLink: string;
  companyName?: string;
  currentYear?: string | number;
};

export const resetLinkTemplate = ({
  name,
  resetLink,
  companyName = 'BlogPS',
  currentYear = new Date().getFullYear(),
}: TemplateParams): string => {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Password Reset</title>
    <style>
      body {
        font-family: Arial, Helvetica, sans-serif;
        background-color: #f9f9f9;
        margin: 0;
        padding: 0;
      }
      .container {
        max-width: 600px;
        margin: 40px auto;
        background: #ffffff;
        border-radius: 8px;
        box-shadow: 0 0 10px rgba(0,0,0,0.1);
        padding: 30px;
      }
      h2 {
        color: #333333;
      }
      p {
        color: #555555;
        line-height: 1.6;
      }
      .button {
        display: inline-block;
        margin-top: 20px;
        padding: 12px 24px;
        background-color: #007bff;
        color: #ffffff !important;
        text-decoration: none;
        border-radius: 5px;
        font-weight: bold;
      }
      .footer {
        margin-top: 30px;
        font-size: 12px;
        color: #888888;
        text-align: center;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <h2>Password Reset Request</h2>
      <p>Hi ${name || 'there'},</p>
      <p>
        We received a request to reset your password for your ${companyName} account.
        Click the button below to reset it.
      </p>
      <p style="text-align: center;">
        <a href="${resetLink}" class="button">Reset Password</a>
      </p>
      <p>
        If you didn’t request a password reset, you can safely ignore this email. 
        This link will expire soon for security reasons.
      </p>
      <div class="footer">
        &copy; ${currentYear} ${companyName}. All rights reserved.
      </div>
    </div>
  </body>
  </html>
  `;
};
