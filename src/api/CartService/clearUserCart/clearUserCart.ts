import { UserCart } from '../getUserCart';
import { ClearUserCartIn } from './ClearUserCartIn';

export const clearUserCart = async ({
	productId,
	dough,
	size,
	onlyOne,
}: ClearUserCartIn): Promise<UserCart[]> => {
	return new Promise<UserCart[]>((resolve, reject) => {
		const storage = localStorage.getItem('userCart');
		let cart: UserCart[] = JSON.parse(storage);

		if (!storage) {
			reject(new Error('Не удалось получить корзину пользователя'));
		}

		try {
			cart = removeCartItem(cart, { productId, dough, size, onlyOne });
			localStorage.removeItem('userCart');
			localStorage.setItem('userCart', JSON.stringify(cart));
			setTimeout(() => resolve(cart), 200);
		} catch (error) {
			reject(error);
		}
	});
};

function removeCartItem(
	cart: UserCart[],
	{ productId, dough, size, onlyOne }: ClearUserCartIn
): UserCart[] {
	if (!productId) {
		return [];
	}

	const itemIndex = cart.findIndex(
		(product) =>
			product.productId === productId &&
			product.dough.value === dough.value &&
			product.size.value === size.value
	);

	if (itemIndex < 0) {
		throw new Error('В корзине не найден продукт');
	}

	if (onlyOne && cart[itemIndex].quantity > 1) {
		cart[itemIndex].quantity -= 1;
		return cart;
	}

	cart.splice(itemIndex, 1);

	return [...cart];
}
