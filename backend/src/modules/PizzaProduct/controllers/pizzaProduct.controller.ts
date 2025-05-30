import { PizzaProductService } from '../services';
import { Request, Response } from 'express';

export class PizzaProductController {
	constructor(private readonly pizzaProductService: PizzaProductService) {}

	async getPizzaProducts(req: Request, res: Response) {
		const pizzaProducts = await this.pizzaProductService.getPizzaProducts();

		res.status(200).json(pizzaProducts);
	}
}
