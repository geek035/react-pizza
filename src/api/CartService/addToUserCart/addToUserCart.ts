import { UserCart } from '../getUserCart';
import { UserCartIn } from './UserCartIn';
import PizzaAsianPrawn from '@assets/images/pizza-asian-prawn.png';
import PizzaCheeseBurger from '@assets/images/pizza-cheese-burger.png';
import PizzaCheeseChicken from '@assets/images/pizza-cheese-chicken.png';
import PizzaCheese from '@assets/images/pizza-cheese.png';

import { PizzaPriceIn, getPizzaCost, getPizzaProduct } from '@api/PizzaService';

export const addToUserCart = async ({
	productId,
	dough,
	size,
}: UserCartIn): Promise<UserCart[]> => {
	return new Promise<UserCart[]>((resolve, reject) => {
		const cart: UserCart[] = JSON.parse(localStorage.getItem('userCart'));

		if (!cart) {
			reject(new Error('Не удалось получить корзину пользователя'));
		}

		const pricePayload: PizzaPriceIn = {
			productId,
			dough: dough.value,
			size: size.value,
		};

		Promise.all([getPizzaProduct(productId), getPizzaCost(pricePayload)]).then(
			([product, price]) => {
				const cartProductIndex = cart.findIndex(
					(item) =>
						item.productId === productId &&
						item.dough.value === dough.value &&
						item.size.value === size.value
				);

				if (cartProductIndex < 0) {
					cart.push({
						productId,
						dough,
						size,
						name: product.name,
						price,
						quantity: 1,
						image: getProductImage(productId),
					});
				} else {
					cart[cartProductIndex].quantity += 1;
				}

				localStorage.removeItem('userCart');
				localStorage.setItem('userCart', JSON.stringify(cart));

				setTimeout(() => {
					resolve(cart);
				}, 300);
			}
		);
	});
};

function getProductImage(productId: number): string {
	switch (productId) {
		case 0:
			return PizzaCheeseBurger;
		case 1:
			return PizzaCheese;
		case 2:
			return PizzaAsianPrawn;
		case 3:
			return PizzaCheeseChicken;
	}
}
