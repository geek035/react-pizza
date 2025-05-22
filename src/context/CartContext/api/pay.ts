import { CartState } from '../CartContext';
import { Dispatch, SetStateAction } from 'react';

import { payForUserCart } from '@api/PaymentService/payForUserCart';
import { PayForUserCart } from '@api/PaymentService/payForUserCart/PayForUserCartIn';
import { OperationResponse } from '@api/models';

export async function pay(
	payload: PayForUserCart,
	setState: Dispatch<SetStateAction<CartState>>
): Promise<OperationResponse> {
	const response = await payForUserCart(payload);

	if (response.success) {
		setState({ list: [] });
	}

	return response;
}
