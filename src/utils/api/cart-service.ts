import UserCart from '@utils/interfaces/user-cart.interface';

const userShoppingCart: UserCart[] = [
	{
		name: 'Сырный цыпленок',
		dough: {
			id: 0,
			value: 101,
			name: 'тонкое',
		},
		size: {
			id: 0,
			value: 201,
			name: '26 cм.',
		},
		quantity: 2,
	},
	{
		name: 'Креветки по-азитски',
		dough: {
			id: 1,
			value: 102,
			name: 'традиционное',
		},
		size: {
			id: 2,
			value: 203,
			name: '40 см.',
		},
		quantity: 1,
	},
	{
		name: 'Чизбургер-пицца',
		dough: {
			id: 0,
			value: 101,
			name: 'тонкое',
		},
		size: {
			id: 1,
			value: 202,
			name: '30 см.',
		},
		quantity: 3,
	},
];

export const getUserCart = (): UserCart[] => {
	return userShoppingCart;
};
