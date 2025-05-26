import { add } from './api/add';
import { clear } from './api/clear';
import { pay } from './api/pay';
import { UserCartIn } from '@api/CartService';
import { ClearUserCartIn } from '@api/CartService/clearUserCart';
import { UserCart, getUserCart } from '@api/CartService/getUserCart';
import { PayForUserCart } from '@api/PaymentService/payForUserCart/PayForUserCartIn';
import { OperationResponse } from '@api/models';
import { ReactNode, createContext, useContext, useEffect, useReducer, useState } from 'react';

export type CartState = { list: UserCart[] };

export type CartApi = {
	addToUserCart: (payload: UserCartIn) => void;
	clearUserCart: (payload?: ClearUserCartIn) => void;
	payForUserCart: (payload: PayForUserCart) => Promise<OperationResponse>;
};

type CartContextType = CartState & CartApi;

type CartProviderProps = { children: ReactNode };

const initialState: CartState = { list: [] };

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: CartProviderProps) => {
	const [state, setState] = useState<CartState>(initialState);

	useEffect(() => {
		const fetchCart = async () => {
			const response = await getUserCart();
			setState({ list: response });
		};

		fetchCart();
	}, []);

	const contextValue: CartContextType = {
		...state,
		addToUserCart: (payload) => add(payload, setState),
		clearUserCart: (payload) => clear(payload, setState),
		payForUserCart: (payload) => pay(payload, setState),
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
