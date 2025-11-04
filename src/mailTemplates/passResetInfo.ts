/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */

export type TemplateParams = {
  name?: string;
  supportLink?: string;
  companyName?: string;
  currentYear?: string | number;
};

export const passResetInfoTemplate = ({
  name,
  supportLink = 'https://blogps.dev/support',
  companyName = 'BlogPS',
  currentYear = new Date().getFullYear(),
}: TemplateParams): string => {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Password Reset Information</title>
    <style>
      body {
        font-family: Arial, Helvetica, sans-serif;
        background-color: #f4f6f8;
        margin: 0;
        padding: 0;
      }
      .container {
        max-width: 600px;
        margin: 40px auto;
        background: #ffffff;
        border-radius: 8px;
        box-shadow: 0 0 10px rgba(0,0,0,0.05);
        padding: 30px;
      }
      h2 {
        color: #222222;
        font-size: 22px;
        margin-bottom: 15px;
      }
      p {
        color: #555555;
        line-height: 1.6;
        font-size: 15px;
      }
      a {
        color: #007bff;
        text-decoration: none;
      }
      a:hover {
        text-decoration: underline;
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
        color: #999999;
        text-align: center;
        border-top: 1px solid #eee;
        padding-top: 15px;
      }
      @media (max-width: 600px) {
        .container {
          margin: 20px;
          padding: 20px;
        }
        h2 {
          font-size: 20px;
        }
      }
    </style>
  </head>
  <body>
    <div class="container">
      <h2>Password Reset Completed</h2>
      <p>Hi ${name || 'there'},</p>
      <p>
        Your password for your <strong>${companyName}</strong> account has been successfully reset.
        If this action was made by you, no further steps are needed.
      </p>
      <p>
        If you did <strong>not</strong> request a password reset, please contact our support team immediately.
      </p>
      <p style="text-align: center;">
        <a href="${supportLink}" class="button">Contact Support</a>
      </p>
      <div class="footer">
        &copy; ${currentYear} ${companyName}. All rights reserved.<br/>
        This is an automated message — please do not reply directly to this email.
      </div>
    </div>
  </body>
  </html>
  `;
};
