import express, { Request, Response } from "express";
import cors from "cors";
import { userRouter } from "./modules/user/user.routes";
import { authRouter } from "./modules/auth/auth.routes";
import { User } from "../generated/prisma";

const app = express();
const port = process.env.PORT || 3000;

declare global {
  namespace Express {
    interface Request {
      user?: User;
    }
  }
}

app.use(cors());
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Welcome back");
});

app.use("/api/v1/user", userRouter);
app.use("/api/v1/login", authRouter);

app.listen(port, () => {
  console.log(`server is runnsing port ${port}`);
});
