import PizzaAsianPrawn from '@assets/images/pizza-asian-prawn.png';
import PizzaCheeseBurger from '@assets/images/pizza-cheese-burger.png';
import PizzaCheeseChicken from '@assets/images/pizza-cheese-chicken.png';
import PizzaCheese from '@assets/images/pizza-cheese.png';

export const pizzaMenuProducts = [
	{
		id: 0,
		name: 'Чизбургер-пицца',
		dough: [101, 102],
		sizes: [201, 202, 203],
		type: [301],
		image: PizzaCheeseBurger,
		price: 400,
		rating: 1.0,
	},
	{
		id: 1,
		name: 'Сырная',
		dough: [101, 102],
		sizes: [201],
		type: [302],
		image: PizzaCheese,
		price: 360,
		rating: 1.5,
	},
	{
		id: 2,
		name: 'Креветки по-азиатски',
		dough: [101],
		sizes: [202],
		type: [304],
		image: PizzaAsianPrawn,
		price: 450,
		rating: 1.2,
	},
	{
		id: 3,
		name: 'Сырный цыпленок',
		dough: [101, 102],
		sizes: [201, 202, 203],
		type: [301],
		image: PizzaCheeseChicken,
		price: 400,
		rating: 1.3,
	},
	{
		id: 4,
		name: 'Сырный цыпленок',
		dough: [101, 102],
		sizes: [201, 202, 203],
		type: [301],
		image: PizzaCheeseChicken,
		price: 400,
		rating: 1.3,
	},
];
