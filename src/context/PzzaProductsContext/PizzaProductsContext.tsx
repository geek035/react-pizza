import { ReactNode, createContext, useContext, useEffect, useReducer } from 'react';

import { filterPizzas, sortPizzas } from '@pages/Home/utils';

import { PizzaMenuProduct, getPizzaMenuProducts } from '@api/PizzaService';

type PizzaProductsState = {
	filtered: PizzaMenuProduct[];
	list: PizzaMenuProduct[];
};

type PizzaProductsAction =
	| { type: 'update'; payload: PizzaMenuProduct[] }
	| { type: 'filter'; filter: number }
	| { type: 'sort'; sorting: string };

type PizzaProductsContextType = PizzaProductsState & {
	dispatch: React.Dispatch<PizzaProductsAction>;
};

const PizzaProductsContext = createContext<PizzaProductsContextType | undefined>(undefined);

const initialState: PizzaProductsState = { list: [], filtered: [] };

const reducer = function (
	state: PizzaProductsState,
	action: PizzaProductsAction
): PizzaProductsState {
	switch (action.type) {
		case 'update':
			return { filtered: action.payload, list: action.payload };

		case 'filter':
			return { ...state, filtered: filterPizzas(state.list, action.filter) };

		case 'sort':
			return { ...state, filtered: sortPizzas(state.list, action.sorting) };
	}
};

type PizzaProductsProviderProps = { children: ReactNode };

export const PizzaProductsProvider = ({ children }: PizzaProductsProviderProps) => {
	const [state, dispatch] = useReducer(reducer, initialState);

	useEffect(() => {
		const fetchCart = async () => {
			const response = await getPizzaMenuProducts();
			dispatch({ type: 'update', payload: response });
		};

		fetchCart();
	}, []);

	return <PizzaProductsContext value={{ ...state, dispatch }}>{children}</PizzaProductsContext>;
};

export const usePizzaProductsContext = (): PizzaProductsContextType => {
	const context = useContext(PizzaProductsContext);

	if (context === undefined) {
		throw Error('Использование контекста без провайдера');
	}

	return context;
};
