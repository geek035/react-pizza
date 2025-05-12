import { pizzaTypesPicklist } from './__mocks__';
import { Picklist } from '@api/models';

export const getPizzaFiltersPicklist = async (): Promise<Picklist[]> => {
	return new Promise<Picklist[]>((resolve) => {
		setTimeout(() => resolve(pizzaTypesPicklist), 300);
	});
};
