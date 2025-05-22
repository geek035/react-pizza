import { SortingPizzasValues } from './sortingPizzasValues';

import { PizzaMenuProduct } from '@api/PizzaService';

export function sortPizzas(
	pizzaProduct: PizzaMenuProduct[],
	sortValue: string
): PizzaMenuProduct[] {
	switch (sortValue) {
		case SortingPizzasValues.Alphabet:
			pizzaProduct.sort((first, second) => first.name.localeCompare(second.name));
			break;
		case SortingPizzasValues.Price:
			pizzaProduct.sort((first, second) => first.price - second.price);
			break;
		case SortingPizzasValues.Populariry:
			pizzaProduct.sort((first, second) => second.rating - first.rating);
			break;
	}

	console.log(pizzaProduct, sortValue);

	return [...pizzaProduct];
}
