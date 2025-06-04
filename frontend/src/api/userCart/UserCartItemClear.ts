import { PicklistItem } from '@api/picklist';

export interface UserCartItemClear {
	userId: number;
	productId?: number;
	dough?: PicklistItem;
	size?: PicklistItem;
	onlyOne?: boolean;
}
