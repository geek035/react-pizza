import { CartState } from '../CartContext';
import { Dispatch, SetStateAction } from 'react';

import { UserCartIn, addToUserCart } from '@api/CartService';

export function add(payload: UserCartIn, setState: Dispatch<SetStateAction<CartState>>) {
	const fetchAdd = async () => {
		const response = await addToUserCart(payload);
		setState({ list: response });
	};

	fetchAdd();
}
