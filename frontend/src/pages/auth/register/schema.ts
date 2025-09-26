import z from "zod";

export const registerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email().min(1, "Email is required"),
  password: z.string().min(8, "Minimum 8 characters"),
  role: z.enum(["BUYER", "SELLER"], {
    error: "Role only can be Buyer or Seller",
  }),
});

export type FormValues = z.infer<typeof registerSchema>;
