import { PizzaMenuProduct } from './PizzaMenuProduct';
import { pizzaMenuProducts } from './__mocks__';

export const getPizzaMenuProducts = async (): Promise<PizzaMenuProduct[]> => {
	return new Promise<PizzaMenuProduct[]>((resolve) => {
		setTimeout(() => resolve(pizzaMenuProducts), 300);
	});
};
