import { CartState } from '../CartContext';
import { UserCartIn, addToUserCart } from '@api/CartService';
import { Dispatch, SetStateAction } from 'react';

export function add(payload: UserCartIn, setState: Dispatch<SetStateAction<CartState>>) {
	const fetchAdd = async () => {
		const response = await addToUserCart(payload);
		setState({ list: response });
	};

	fetchAdd();
}
