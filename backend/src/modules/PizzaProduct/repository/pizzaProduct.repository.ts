import { PizzaProduct } from '../entities';
import fs from 'fs/promises';
import path from 'path';

import { ErrorsCodes } from '@/lib/enums';
import { SystemError } from '@/lib/errors';
import { appRoot } from '@/paths';

export interface IPizzaProductRepository {
	findAll(): Promise<Array<PizzaProduct>>;
	findById(id: number): Promise<PizzaProduct>;
}

export class PizzaProductRepository implements IPizzaProductRepository {
	async findAll(): Promise<PizzaProduct[]> {
		const data = await fs.readFile(
			path.join(appRoot, 'data', 'pizzaProducts.json'),
			'utf-8'
		);
		const json: Array<PizzaProduct> = JSON.parse(data);

		const pizzaProducts = json.map(
			(object) =>
				new PizzaProduct(
					object.id,
					object.name,
					object.dough,
					object.sizes,
					object.type,
					object.image,
					object.price,
					object.rating
				)
		);

		return pizzaProducts;
	}

	async findById(id: number): Promise<PizzaProduct> {
		const data = await fs.readFile(
			path.join(appRoot, 'data', 'pizzaProducts.json'),
			'utf-8'
		);

		const json: Array<PizzaProduct> = JSON.parse(data);

		const pizza: PizzaProduct | undefined = json.find(
			(object) => object.id === id
		);

		if (!pizza)
			throw new SystemError(
				`Продукта с id ${id} не существует`,
				ErrorsCodes.REP_NOT_FOUND
			);

		return pizza;
	}
}
