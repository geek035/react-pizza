import { Picklist } from '@api/models';

export type UserCart = {
	name: string;
	dough: Picklist;
	size: Picklist;
	quantity: number;
	image: string;
	price: number;
};
