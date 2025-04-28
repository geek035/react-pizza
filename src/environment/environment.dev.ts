import PizzaAsianPrawn from '@assets/images/pizza-asian-prawn.png';
import PizzaCheeseBurger from '@assets/images/pizza-cheese-burger.png';
import PizzaCheeseChicken from '@assets/images/pizza-cheese-chicken.png';
import PizzaCheese from '@assets/images/pizza-cheese.png';

export const pizzaTypesPicklist = [
	{
		id: 0,
		value: 301,
		name: 'Мясная',
	},
	{
		id: 1,
		value: 302,
		name: 'Вегетарианская',
	},
	{
		id: 2,
		value: 303,
		name: 'Гриль',
	},
	{
		id: 3,
		value: 304,
		name: 'Острая',
	},
	{
		id: 4,
		value: 305,
		name: 'Закрытая',
	},
];

export const pizzaDoughPicklist = [
	{
		id: 0,
		value: 101,
		name: 'тонкое',
	},
	{
		id: 1,
		value: 102,
		name: 'традиционное',
	},
];

export const pizzaSizesPickList = [
	{
		id: 0,
		value: 201,
		name: '26 см.',
	},
	{
		id: 1,
		value: 202,
		name: '30 см.',
	},
	{
		id: 2,
		value: 203,
		name: '40 см.',
	},
];

export const pizzaMenuProducts = [
	{
		id: 0,
		name: 'Чизбургер-пицца',
		dough: [101, 102],
		sizes: [201, 202, 203],
		type: [301],
		image: PizzaCheeseBurger,
	},
	{
		id: 1,
		name: 'Сырная',
		dough: [101, 102],
		sizes: [201],
		type: [302],
		image: PizzaCheese,
	},
	{
		id: 2,
		name: 'Креветки по-азатски',
		dough: [101],
		sizes: [202],
		type: [304],
		image: PizzaAsianPrawn,
	},
	{
		id: 3,
		name: 'Сырный цыпленок',
		dough: [101, 102],
		sizes: [201, 202, 203],
		type: [301],
		image: PizzaCheeseChicken,
	},
];
