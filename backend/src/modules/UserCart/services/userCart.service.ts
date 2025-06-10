import { UserCartItemClear, UserCartItemIn } from '../DTO';
import { UserCartItem } from '../entities';
import { IUserCartRepository } from '../repository';

import { ErrorsCodes } from '@/lib/enums';
import { SystemError } from '@/lib/errors';
import { IPizzaProductRepository } from '@/modules/PizzaProduct';

export class UserCartService {
	constructor(
		private readonly userCartRepository: IUserCartRepository,
		private readonly pizzaProductRepository: IPizzaProductRepository
	) {}

	async getUserCart(userId: number): Promise<Array<UserCartItem>> {
		try {
			const cart = await this.userCartRepository.readUserCart(userId);
			return cart;
		} catch (err: any) {
			if (
				err instanceof SystemError &&
				err.error === ErrorsCodes.REP_NOT_FOUND
			) {
				await this.userCartRepository.createUserCart(userId, []);

				return [];
			}

			throw err;
		}
	}

	async addToUserCart(dto: UserCartItemIn): Promise<Array<UserCartItem>> {
		try {
			const cart = await this.userCartRepository.readUserCart(dto.userId);
			const itemIndex = cart.findIndex(
				(item) =>
					item.productId === dto.productId &&
					item.dough.value === dto.dough.value &&
					item.size.value === dto.size.value
			);

			if (itemIndex < 0) {
				const cartItem = await this.toUserCartItem(dto);
				cart.push(cartItem);

				await this.userCartRepository.updateUserCart(dto.userId, cart);
			} else {
				const price = this.getCartItemPrice(cart[itemIndex], true);

				cart[itemIndex].quantity += 1;
				cart[itemIndex].price = price;

				await this.userCartRepository.updateUserCart(dto.userId, cart);
			}

			return cart;
		} catch (err: any) {
			if (
				err instanceof SystemError &&
				err.error === ErrorsCodes.REP_NOT_FOUND
			) {
				const cartItem = await this.toUserCartItem(dto);
				await this.userCartRepository.createUserCart(dto.userId, [cartItem]);

				return [cartItem];
			}

			throw err;
		}
	}

	async clearUserCart(dto: UserCartItemClear): Promise<Array<UserCartItem>> {
		if (dto.productId && dto.dough && dto.size) {
			const cart = await this.userCartRepository.readUserCart(dto.userId);

			const itemIndex = cart.findIndex(
				(item) =>
					item.productId === dto.productId &&
					item.dough.value === dto.dough?.value &&
					item.size.value === dto.size?.value
			);

			if (itemIndex < 0)
				throw new Error(
					`Продукт не найден в корзине пользователя ${dto.userId}`
				);

			if (!dto.onlyOne || cart[itemIndex].quantity === 1) {
				cart.splice(itemIndex, 1);
			} else if (dto.onlyOne) {
				const price = this.getCartItemPrice(cart[itemIndex], false);

				cart[itemIndex].quantity -= 1;
				cart[itemIndex].price = price;
			}

			await this.userCartRepository.updateUserCart(dto.userId, cart);

			return cart;
		} else {
			await this.userCartRepository.deleteUserCart(dto.userId);

			return [];
		}
	}

	private async toUserCartItem(dto: UserCartItemIn): Promise<UserCartItem> {
		const pizza = await this.pizzaProductRepository.findById(dto.productId);
		const dough = dto.dough.value;
		const size = dto.size.value;

		const price = pizza.price * this.getPriceCoefficient(dough, size);

		return new UserCartItem(
			dto.productId,
			pizza.name,
			dto.dough,
			dto.size,
			1,
			pizza.image,
			price
		);
	}

	private getCartItemPrice(userCartItem: UserCartItem, increment: boolean) {
		const quantity = userCartItem.quantity;
		const dough = userCartItem.dough.value;
		const size = userCartItem.size.value;
		const newQuantity = increment ? quantity + 1 : quantity - 1;

		const coefficient = this.getPriceCoefficient(dough, size);
		const initialPrice = userCartItem.price / (coefficient * quantity);

		return initialPrice * coefficient * newQuantity;
	}

	private getPriceCoefficient(dough: number, size: number): number {
		return (1 + 0.2 * (dough % 101)) * (1 + 0.3 * (size % 201));
	}
}
