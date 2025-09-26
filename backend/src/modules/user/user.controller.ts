import { PrismaClient } from "../../../generated/prisma";
import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { UserSchema } from "./user.schema";
import crypto from "crypto";
import nodemailer from "nodemailer";

const prisma = new PrismaClient();
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "mchinkate1414@gmail.com",
    pass: process.env.GMAIL_PASS,
  },
});
const generateOtp = () => crypto.randomInt(100000, 999999).toString();
export const handleGetUsers = async (req: Request, res: Response) => {
  const allUsers = await prisma.user.findMany();
  const count = await prisma.user.count();
  console.log(allUsers);
  return res.status(200).json({ status: 200, count: count, data: allUsers });
};

export const handleCreateUser = async (req: Request, res: Response) => {
  const { name, email, password, role } = req.body;
  try {
    UserSchema.parse(req.body);
  } catch (error) {
    res.status(400).json({ message: "Schema validation error", error });
    return;
  }
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const isUserExist = await prisma.user.findUnique({
      where: { email: email },
    });

    if (isUserExist) {
      return res
        .status(409)
        .json({ status: 409, message: "Email already exist" });
    }
    const user = { name, email, password: hashedPassword, role };
    const createdUser = await prisma.user.create({
      data: user,
    });
    return res.status(201).json({ status: 201, data: createdUser });
  } catch (error) {
    console.log(error);
    return res.status(500);
  }
};


