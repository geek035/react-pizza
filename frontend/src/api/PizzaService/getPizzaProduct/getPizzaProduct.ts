import { PizzaMenuProduct } from '../getPizzaMenuProducts';
import { pizzaMenuProducts } from '../getPizzaMenuProducts/__mocks__';

export const getPizzaProduct = async (productId: number): Promise<PizzaMenuProduct> => {
	return new Promise<PizzaMenuProduct>((resolve) => {
		const product = pizzaMenuProducts.find((pizza) => pizza.id === productId);

		setTimeout(() => resolve(product), 150);
	});
};
