import Fastify from "fastify";
import { restaurantRoutes } from "./modules/restaurants/routes";
import { errorHandler } from "./shared/http/error-handler";

export const app = Fastify({
  logger: true,
});

app.setErrorHandler(errorHandler);

app.register(restaurantRoutes, {
  prefix: "/restaurants",
});
