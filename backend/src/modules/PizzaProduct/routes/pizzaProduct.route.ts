import { PizzaProductController } from '../controllers';
import { PizzaProductRepository } from '../repository';
import { PizzaProductService } from '../services';
import { Router } from 'express';

export const pizzaProductRoute = Router();

const pizzaProductRepository = new PizzaProductRepository();
const pizzaProductService = new PizzaProductService(pizzaProductRepository);
const pizzaProductController = new PizzaProductController(pizzaProductService);

pizzaProductRoute.get('/', pizzaProductController.getPizzaProducts.bind(pizzaProductController));
