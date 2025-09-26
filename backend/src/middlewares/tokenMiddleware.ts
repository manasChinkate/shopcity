import { PrismaClient, User } from "../../generated/prisma";
import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
const SECRET = process.env.JWT_SECRET || "";

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

export const tokenMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const prisma = new PrismaClient();
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    next();
    return;
  } else {
    try {
      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, SECRET) as { id: number };
      const user = await prisma.user.findFirst({
        where: { id: decoded.id },
      });

      if (!user) {
        next();
        return;
      } else {
        req.user = user;
        next();
        return;
      }
    } catch (error) {
      next();
      return;
    }
  }
};
