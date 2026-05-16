import { Request, Response, NextFunction } from 'express';
import { z, ZodError } from 'zod';
import { sendError } from '../utils/response.util';

export const validate = (schema: z.ZodObject<any, any>) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        return sendError(res, 'Validation error', 400, error.issues.map((err: any) => ({
          path: err.path.join('.'),
          message: err.message,
        })));
      }
      return sendError(res, 'Internal server error during validation', 500);
    }
  };
};
