import bcrypt from "bcrypt";
import { Request, Response } from "express";
import { PrismaClient, User } from "../../../generated/prisma";
import jwt from "jsonwebtoken";
const prisma = new PrismaClient();

function generateToken(user: User) {
  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    throw new Error("JWT_SECRET environment variable is not defined");
  }
  const token = jwt.sign(
    {
      name: user.name,
      email: user.email,
      id: user.id,
      role: user.role,
    },
    jwtSecret
  );
  return token;
}

export const handleLogin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({
      where: { email: email },
    });
    if (!user) {
      return res
        .status(409)
        .json({ status: 409, message: "Please register first" });
    }
    if (!user.password || !user.email) {
      return res
        .status(401)
        .json({ status: 401, message: "Invalid credentials" });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res
        .status(401)
        .json({ status: 401, message: "Invalid credentials" });
    }
    const token = generateToken(user);
    return res.status(200).json({ status: 200, data: user, token: token });
  } catch (error) {
    console.log(error);
    return res.status(500);
  }
};
