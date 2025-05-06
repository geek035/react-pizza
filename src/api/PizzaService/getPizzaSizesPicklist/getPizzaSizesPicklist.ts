import { pizzaSizesPickList } from './__mocks__';
import { Picklist } from '@api/models';

export const getPizzaSizesPicklist = (): Picklist[] => {
	return pizzaSizesPickList;
};
