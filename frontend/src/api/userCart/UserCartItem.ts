import { PicklistItem } from '@api/picklist';

export interface UserCartItem {
	productId: number;
	name: string;
	dough: PicklistItem;
	size: PicklistItem;
	quantity: number;
	image: string;
	price: number;
}
