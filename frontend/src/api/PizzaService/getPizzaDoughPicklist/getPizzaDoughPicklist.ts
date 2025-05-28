import { pizzaDoughPicklist } from './__mocks__';

import { Picklist } from '@api/models';

export const getPizzaDoughPicklist = async (): Promise<Picklist[]> => {
	return new Promise<Picklist[]>((resolve) => {
		setTimeout(() => resolve(pizzaDoughPicklist));
	});
};
