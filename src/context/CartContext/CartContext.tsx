import { add } from './api/add';
import { UserCartIn } from '@api/CartService';
import { UserCart, getUserCart } from '@api/CartService/getUserCart';
import { ReactNode, createContext, useContext, useEffect, useReducer } from 'react';

type CartState = { list: UserCart[] };

export type CartAction = { type: 'update'; payload: UserCart[] };

export type CartApi = {
	addToUserCart: (payload: UserCartIn) => void;
};

type CartContextType = CartState & CartApi;

type CartProviderProps = { children: ReactNode };

const initialState: CartState = { list: [] };

const CartContext = createContext<CartContextType | undefined>(undefined);

const reducer = (state: CartState, action: CartAction): CartState => {
	switch (action.type) {
		case 'update':
			return { ...state, list: action.payload };

		default:
			throw new Error();
	}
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

	const contextValue: CartContextType = {
		...state,
		addToUserCart: (payload) => add(payload, dispatch),
	};

	return <CartContext value={contextValue}>{children}</CartContext>;
};

export const useCartContext = (): CartContextType => {
	const context = useContext(CartContext);

	if (context === undefined) {
		throw Error('Использование контекста без провайдера');
	}

	return context;
};
