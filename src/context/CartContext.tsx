import { UserCart, getUserCart } from '@api/CartService/getUserCart';
import { ReactNode, act, createContext, useContext, useEffect, useReducer } from 'react';

type CartState = {
	list: UserCart[];
};

type CartAction = { type: 'get' } | { type: 'update'; payload: UserCart[] };

type CartContextType = CartState & {
	dispatch: React.Dispatch<CartAction>;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

const initialState: CartState = {
	list: [],
};

const reducer = (state: CartState, action: CartAction): CartState => {
	switch (action.type) {
		case 'get':
			return { list: [] };

		case 'update':
			return { list: action.payload };

		default:
			throw new Error();
	}
};

type CartProviderProps = {
	children: ReactNode;
};

export const CartProvider = ({ children }: CartProviderProps) => {
	const [state, dispatch] = useReducer(reducer, initialState);

	useEffect(() => {
		const fetchCart = async () => {
			const response = await getUserCart();
			dispatch({ type: 'update', payload: response });
		};

		fetchCart();
	}, []);

	return <CartContext value={{ ...state, dispatch }}>{children}</CartContext>;
};

export const useCartContext = (): CartContextType => {
	const context = useContext(CartContext);

	if (context === undefined) {
		throw Error('Использование контекста без провайдера');
	}

	return context;
};
