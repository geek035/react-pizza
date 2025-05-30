import { PicklistItem } from '@/modules/Picklist';

export class UserCartItemClear {
	constructor(
		public userId: number,
		public productId: number | undefined,
		public dough: PicklistItem | undefined,
		public size: PicklistItem | undefined,
		public onlyOne: boolean | undefined
	) {}
}
