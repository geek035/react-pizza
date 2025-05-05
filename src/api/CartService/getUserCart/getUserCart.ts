import { userShoppingCart } from './__mocks__';
import { UserCart } from '@api/CartService';

export const getUserCart = (): UserCart[] => {
	return userShoppingCart;
};
