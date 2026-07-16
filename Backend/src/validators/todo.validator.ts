import { z } from "zod";

export const todoSchema = z.object({
  title: z.string().min(3),
  description: z.string().nullish(),
  priority: z.enum([
    "Low",
    "Medium",
    "High",
  ]).nullish(),
  completed: z.boolean().nullish(),
  dueDate: z.string().nullish(),
});