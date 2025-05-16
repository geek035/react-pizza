import { Picklist } from '@api/models';

export type UserCart = {
	productId: number;
	name: string;
	dough: Picklist;
	size: Picklist;
	quantity: number;
	image: string;
	price: number;
};
