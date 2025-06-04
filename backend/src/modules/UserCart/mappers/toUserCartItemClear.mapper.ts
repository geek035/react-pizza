import { UserCartItemClear } from '../DTO';
import { Request } from 'express';

export const toUserCartItemClear = (req: Request) => {
	return new UserCartItemClear(
		Number(req.params.id),
		req.body.productId,
		req.body.dough,
		req.body.size,
		req.body.onlyOne
	);
};
