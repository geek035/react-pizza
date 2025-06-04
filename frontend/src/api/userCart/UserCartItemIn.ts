import { PicklistItem } from '@api/picklist';

export interface UserCartItemIn {
	userId: number;
	productId: number;
	dough: PicklistItem;
	size: PicklistItem;
}
