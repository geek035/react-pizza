import { pizzaSizesPickList } from './__mocks__';

import { Picklist } from '@api/models';

export const getPizzaSizesPicklist = async (): Promise<Picklist[]> => {
	return new Promise<Picklist[]>((resolve) => {
		setTimeout(() => resolve(pizzaSizesPickList), 300);
	});
};
