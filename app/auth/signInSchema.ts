import z from "zod";

export const signInSchema = z.object({
  email: z.email("Please check your email again.").min(1, "Email is required."),
  password: z.string().min(1, "Password is required."),
});
