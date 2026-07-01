import { err } from "../../shared/errors";
import * as restaurantRepository from "./repository";
import type { createRestaurantInput } from "./schema";

export async function createRestaurant(data: createRestaurantInput) {
  const restaurant = await restaurantRepository.findRestaurantByName(data.name);

  if (restaurant) {
    throw err.conflict("Restaurant already exists");
  }

  return restaurantRepository.createRestaurant(data);
}
