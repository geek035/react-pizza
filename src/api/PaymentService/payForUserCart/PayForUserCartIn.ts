import { UserCart } from '@api/CartService';

export type PayForUserCart = {
	userId: number;
	userCart: UserCart[];
};
