import { PicklistItem } from '@modules/Picklist';

export class UserCartItem {
	constructor(
		public productId: number,
		public name: string,
		public dough: PicklistItem,
		public size: PicklistItem,
		public quantity: number,
		public image: string,
		public price: number
	) {}
}
