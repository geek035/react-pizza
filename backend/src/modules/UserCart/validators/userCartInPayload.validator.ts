import { Request } from 'express';

export const userCartInPayloadValidator = (req: Request) => {
	if (!req.body || Object.keys(req.body).length === 0)
		throw new Error('Отсутвует тело запроса');

	if (!req.body.productId) throw new Error('Отстутвуте id продукта');

	if (!req.body.dough) throw new Error('Отствуют данные о тесте');

	if (!req.body.size) throw new Error('Отствуют данные о размере');
};
