import { PayForUserCart } from './PayForUserCartIn';

import { OperationResponse } from '@api/models';

export const payForUserCart = async ({
	userId,
	userCart,
}: PayForUserCart): Promise<OperationResponse> => {
	return new Promise<OperationResponse>((resolve, reject) => {
		const storaged = localStorage.getItem('userCart');

		if (!storaged) {
			reject(new Error('Не удалось получить корзину пользователя'));
			return;
		}

		localStorage.setItem('userCart', JSON.stringify([]));
		setTimeout(() => resolve({ success: true }), 300);
	});
};
