import { Picklist } from '@api/models';

type ClearPayload = {
	productId: number;
	dough: Picklist;
	size: Picklist;
	onlyOne: boolean;
};

export type ClearUserCartIn = Partial<ClearPayload>;
