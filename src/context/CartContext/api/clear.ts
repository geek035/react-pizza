import { CartState } from '../CartContext';
import { ClearUserCartIn, clearUserCart } from '@api/CartService/clearUserCart';
import { Dispatch, SetStateAction } from 'react';

export function clear(payload: ClearUserCartIn, setState: Dispatch<SetStateAction<CartState>>) {
	const fetchClear = async () => {
		const response = await clearUserCart(payload);
		setState({ list: response });
	};

	fetchClear();
}
