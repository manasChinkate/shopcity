import z from "zod";

export const UserSchema = z.object({
  id: z.number().optional(),
  name: z.string().trim().min(1, "Name is required"),
  email: z.email(),
  password: z.string().trim().min(8, "Minimum 8 characters"),
  dob: z.string().optional(),
  profilePic: z.string().optional(),
  age: z.string().optional(),
  role: z.enum(["ADMIN", "BUYER", "SELLER"]),
});
