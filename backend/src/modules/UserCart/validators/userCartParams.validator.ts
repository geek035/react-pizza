import { Request } from 'express';

export const userCartParamsValidator = (req: Request) => {
	if (!req.params?.id) throw new Error('Отсутствует id пользователя');

	if (Number.isNaN(req.params.id))
		throw new Error('Неверный формат id пользователя');
};
