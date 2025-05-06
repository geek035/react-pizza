import { pizzaTypesPicklist } from './__mocks__';
import { Picklist } from '@api/models';

export const getPizzaFiltersPicklist = (): Picklist[] => {
	return pizzaTypesPicklist;
};
