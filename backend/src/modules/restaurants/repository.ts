import { prisma } from "../../lib/prisma";
import type { createRestaurantInput } from "./schema";

export async function createRestaurant(data: createRestaurantInput) {
  return prisma.restaurants.create({ data });
}

export async function findAllRestaurants() {
  const restaurants = prisma.restaurants.findMany();

  return restaurants;
}

export async function findRestaurantByName(
  name: createRestaurantInput["name"],
) {
  const restaurant = prisma.restaurants.findFirst({
    where: {
      name,
    },
  });

  return restaurant;
}
