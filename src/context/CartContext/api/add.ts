import { CartAction } from '../CartContext';
import { UserCartIn, addToUserCart } from '@api/CartService';

export function add(payload: UserCartIn, dispatch: React.Dispatch<CartAction>) {
	const fetchAdd = async () => {
		const response = await addToUserCart(payload);
		dispatch({ type: 'update', payload: response });
	};

	fetchAdd();
}
