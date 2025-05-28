import { getPizzaMenuProducts } from '../getPizzaMenuProducts';
import { PizzaPriceIn } from './PizzaPriceIn';

export const getPizzaCost = async ({ productId, dough, size }: PizzaPriceIn): Promise<number> => {
	return new Promise<number>((resolve, reject) => {
		getPizzaMenuProducts().then((products) => {
			const product = products.find((pizza) => pizza.id === productId);

			if (!product) {
				reject(new Error(`Продукт с идентификатором ${productId} не найден`));
				return;
			}

			const price = product.price * (1 + 0.2 * (dough % 101)) * (1 + 0.3 * (size % 201));

			setTimeout(() => resolve(price), 300);
		});
	});
};
