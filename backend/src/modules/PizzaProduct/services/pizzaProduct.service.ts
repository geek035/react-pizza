import { PizzaProduct } from '../entities';
import { IPizzaProductRepository } from '../repository/pizzaProduct.repository';

export class PizzaProductService {
	constructor(private readonly pizzaProductRepository: IPizzaProductRepository) {}

	async getPizzaProducts(): Promise<Array<PizzaProduct>> {
		return this.pizzaProductRepository.findAll();
	}

	async getPizzaProductById(id: number): Promise<PizzaProduct> {
		return this.pizzaProductRepository.findById(id);
	}
}
