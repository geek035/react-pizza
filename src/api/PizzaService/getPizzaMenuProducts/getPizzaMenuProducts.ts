import { PizzaMenuProduct } from './PizzaMenuProduct';
import { pizzaMenuProducts } from './__mocks__';

export const getPizzaMenuProducts = (): PizzaMenuProduct[] => {
	return pizzaMenuProducts;
};
