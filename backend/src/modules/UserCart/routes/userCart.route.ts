import { UserCartController } from '../controllers/userCart.controller';
import { UserCartRepository } from '../repository';
import { UserCartService } from '../services';
import { Router } from 'express';

import { PizzaProductRepository } from '@/modules/PizzaProduct';

export const userCartRoute = Router();

const pizzaCartRepository = new PizzaProductRepository();
const userCartRepository = UserCartRepository.getIsntance();
const userCartService = new UserCartService(
	userCartRepository,
	pizzaCartRepository
);
const userCartController = new UserCartController(userCartService);

userCartRoute.get(
	'/:id',
	userCartController.getUserCart.bind(userCartController)
);

userCartRoute.patch(
	'/:id',
	userCartController.addUserCart.bind(userCartController)
);

userCartRoute.patch(
	'/:id/clear',
	userCartController.clearUserCart.bind(userCartController)
);
