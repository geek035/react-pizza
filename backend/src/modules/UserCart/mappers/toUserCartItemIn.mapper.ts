import { UserCartItemIn } from '../DTO';
import { Request } from 'express';

export const toUserCartItemIn = (req: Request): UserCartItemIn => {
	return new UserCartItemIn(
		Number(req.params.id),
		req.body.productId,
		req.body.dough,
		req.body.size
	);
};
