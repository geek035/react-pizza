import { userShoppingCart } from './__mocks__';
import { UserCart } from '@api/CartService';

export const getUserCart = async (): Promise<UserCart[]> => {
	return new Promise<UserCart[]>((resolve) => {
		setTimeout(() => resolve(userShoppingCart), 300);
	});
};
