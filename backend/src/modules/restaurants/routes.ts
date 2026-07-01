import type { FastifyInstance } from "fastify";
import { createRestaurantSchema } from "./schema";
import * as service from "./service";

export async function restaurantRoutes(app: FastifyInstance) {
  app.post('/', async (request, reply) => {
    const body = createRestaurantSchema.parse(request.body)
  
    const restaurant = await service.createRestaurant(body)

    return reply.code(201).send(restaurant)
  })
}