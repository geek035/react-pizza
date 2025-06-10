import { toUserCartItemClear, toUserCartItemIn } from '../mappers';
import { UserCartService } from '../services';
import {
	userCartInPayloadValidator,
	userCartParamsValidator,
} from '../validators';
import { Request, Response } from 'express';

export class UserCartController {
	constructor(private readonly userCartService: UserCartService) {}

	async getUserCart(req: Request, res: Response) {
		userCartParamsValidator(req);

		const userId = Number(req.params.id);

		const cart = await this.userCartService.getUserCart(userId);

		res.status(200).json(cart);
	}

	async addUserCart(req: Request, res: Response) {
		userCartParamsValidator(req);
		userCartInPayloadValidator(req);

		const payload = toUserCartItemIn(req);

		const cart = await this.userCartService.addToUserCart(payload);

		res.status(200).json(cart);
	}

	async clearUserCart(req: Request, res: Response) {
		userCartParamsValidator(req);

		const payload = toUserCartItemClear(req);

		const cart = await this.userCartService.clearUserCart(payload);

		res.status(200).json(cart);
	}
}
