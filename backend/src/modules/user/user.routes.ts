import { Router } from "express";
import { handleCreateUser, handleGetUsers } from "./user.controller";

export const userRouter = Router();

userRouter.get("/", handleGetUsers);
userRouter.post("/", handleCreateUser);
