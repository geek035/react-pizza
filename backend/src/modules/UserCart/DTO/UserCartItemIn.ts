import { PicklistItem } from '@/modules/Picklist';

export class UserCartItemIn {
	constructor(
		public userId: number,
		public productId: number,
		public dough: PicklistItem,
		public size: PicklistItem
	) {}
}
