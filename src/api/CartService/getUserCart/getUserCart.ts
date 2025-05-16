import { UserCart } from '@api/CartService';

export const getUserCart = async (): Promise<UserCart[]> => {
	return new Promise<UserCart[]>((resolve) => {
		const storage = localStorage.getItem('userCart');
		const cart = (storage && JSON.parse(storage)) ?? [];

		if (!storage) {
			localStorage.setItem('userCart', JSON.stringify(cart));
		}

		setTimeout(() => resolve(cart), 300);
	});
};
