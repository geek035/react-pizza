import { PizzaProduct } from '../PizzaProduct';
import { FILTER_ALL_VALUE } from './filterAllIndetificator';

export function filterPizzas(pizzaProducts: PizzaProduct[], type: number): PizzaProduct[] {
	if (type === FILTER_ALL_VALUE) return [...pizzaProducts];

	return pizzaProducts.filter((pizza) => pizza.type.includes(type));
}
