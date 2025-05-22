import { CartState } from '../CartContext';
import { Dispatch, SetStateAction } from 'react';

import { ClearUserCartIn, clearUserCart } from '@api/CartService/clearUserCart';

export function clear(payload: ClearUserCartIn, setState: Dispatch<SetStateAction<CartState>>) {
	const fetchClear = async () => {
		const response = await clearUserCart(payload);
		setState({ list: response });
	};

	fetchClear();
}
