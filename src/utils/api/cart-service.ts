import PizzaAsianPrawn from '@assets/images/pizza-asian-prawn.png';
import PizzaCheeseBurger from '@assets/images/pizza-cheese-burger.png';
import PizzaCheeseChicken from '@assets/images/pizza-cheese-chicken.png';

import UserCart from '@utils/interfaces/user-cart.interface';

const userShoppingCart: UserCart[] = [
	{
		name: 'Сырный цыпленок',
		image: PizzaCheeseChicken,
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
		price: 385,
	},
	{
		name: 'Креветки по-азитски',
		image: PizzaAsianPrawn,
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
		price: 290,
	},
	{
		name: 'Чизбургер-пицца',
		image: PizzaCheeseBurger,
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
		price: 117,
	},
];

export const getUserCart = (): UserCart[] => {
	return userShoppingCart;
};
