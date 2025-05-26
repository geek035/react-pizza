import { Picklist } from '@api/models';

export type UserCartIn = {
	productId: number;
	dough: Picklist;
	size: Picklist;
};
