import { CartAction } from '../CartContext';
import { ClearUserCartIn, clearUserCart } from '@api/CartService/clearUserCart';

export function clear(payload: ClearUserCartIn, dispatch: React.Dispatch<CartAction>) {
	const fetchClear = async () => {
		const response = await clearUserCart(payload);
		dispatch({ type: 'update', payload: response });
	};

	fetchClear();
}
