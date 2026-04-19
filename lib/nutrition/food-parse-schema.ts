import { z } from "zod";

export const foodEstimateSchema = z.object({
  title: z.string().min(1).max(200),
  kcal: z.number().nonnegative().max(15000),
  macros: z.object({
    carbs: z.number().nonnegative().max(2000),
    protein: z.number().nonnegative().max(2000),
    fat: z.number().nonnegative().max(2000),
  }),
  serving: z.string().min(1).max(500),
});

export type FoodEstimate = z.infer<typeof foodEstimateSchema>;
