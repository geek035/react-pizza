import {
	pizzaDoughPicklist,
	pizzaMenuProducts,
	pizzaSizesPickList,
	pizzaTypesPicklist,
} from '../../environment/environment.dev';

import Picklist from '@utils/interfaces/picklist';
import PizzaMenuProduct from '@utils/interfaces/pizza-menu-product.interface';
import PizzaPricePayload from '@utils/interfaces/pizza-price-payload.interface';

export const getPizzaFiltersPicklist = (): Picklist[] => {
	return pizzaTypesPicklist;
};

export const getPizzaDoughPicklist = (): Picklist[] => {
	return pizzaDoughPicklist;
};

export const getPizzaSizesPicklist = (): Picklist[] => {
	return pizzaSizesPickList;
};

export const getPizzaMenuProducts = (): PizzaMenuProduct[] => {
	return pizzaMenuProducts;
};

export const getPizzaCost = ({ id, dough, size }: PizzaPricePayload) => {
	return 395;
};
