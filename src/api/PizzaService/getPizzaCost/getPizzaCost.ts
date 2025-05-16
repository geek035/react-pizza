import { PizzaPriceIn } from './PizzaPriceIn';

export const getPizzaCost = async ({ productId, dough, size }: PizzaPriceIn): Promise<number> => {
	return new Promise<number>((resolve) => {
		setTimeout(() => resolve(365), 300);
	});
};
