import z from "zod";

export const planEnumSchema = z.enum(['standard', 'premium'])

export const createRestaurantSchema = z.object({
  name: z.string(),
  plan: planEnumSchema
})

export type createRestaurantInput = z.infer<typeof createRestaurantSchema>