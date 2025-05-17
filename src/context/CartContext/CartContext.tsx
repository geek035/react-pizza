import { add } from './api/add';
import { clear } from './api/clear';
import { pay } from './api/pay';
import { UserCartIn } from '@api/CartService';
import { ClearUserCartIn } from '@api/CartService/clearUserCart';
import { UserCart, getUserCart } from '@api/CartService/getUserCart';
import { PayForUserCart } from '@api/PaymentService/payForUserCart/PayForUserCartIn';
import { OperationResponse } from '@api/models';
import { ReactNode, createContext, useContext, useEffect, useReducer } from 'react';

type CartState = { list: UserCart[] };

export type CartAction = { type: 'update'; payload: UserCart[] };

export type CartApi = {
	addToUserCart: (payload: UserCartIn) => void;
	clearUserCart: (payload?: ClearUserCartIn) => void;
	payForUserCart: (payload: PayForUserCart) => Promise<OperationResponse>;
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
		clearUserCart: (payload) => clear(payload, dispatch),
		payForUserCart: (payload) => pay(payload, dispatch),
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
