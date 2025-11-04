/* eslint-disable @typescript-eslint/no-explicit-any */
export default class AppError extends Error {
  public statusCode: number;
  public code: string;
  public isOperational: boolean;
  public errors: any[];
  public data: unknown;
  public success: boolean;

  constructor(
    message = 'Something went wrong',
    statusCode = 500,
    code = 'ServerError',
    errors: any[] = [],
    data: unknown = null,
    stack?: string,
  ) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.errors = errors;
    this.data = data;
    this.success = false;
    this.isOperational = true;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}
