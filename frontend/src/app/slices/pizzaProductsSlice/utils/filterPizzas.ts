import { FILTER_ALL_VALUE } from './filterAllIndetificator';

import { PizzaMenuProduct } from '@api/PizzaService';

export function filterPizzas(pizzaProducts: PizzaMenuProduct[], type: number): PizzaMenuProduct[] {
	if (type === FILTER_ALL_VALUE) return [...pizzaProducts];

	return pizzaProducts.filter((pizza) => pizza.type.includes(type));
}
