import { pizzaDoughPicklist } from './__mocks__';
import { Picklist } from '@api/models';

export const getPizzaDoughPicklist = (): Picklist[] => {
	return pizzaDoughPicklist;
};
