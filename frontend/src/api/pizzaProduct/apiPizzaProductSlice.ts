import type { PizzaProduct } from './PizzaProduct';
import { SortingPizzasValues, filterPizzas, sortPizzas } from './utils';
import { EntityState, createEntityAdapter, createSelector } from '@reduxjs/toolkit';

import { apiSlice } from '@app/slices/apiSlice';

import { PicklistItem } from '@api/picklist';

export type { PizzaProduct };

const pizzaProductsAdapter = createEntityAdapter<PizzaProduct>();
const initialState = pizzaProductsAdapter.getInitialState();

export const apiPizzaProductSlice = apiSlice.injectEndpoints({
	endpoints: (builder) => ({
		getPizzaProducts: builder.query<EntityState<PizzaProduct, number>, void>({
			query: () => '/pizzaProducts',
			transformResponse(res: Array<PizzaProduct>) {
				return pizzaProductsAdapter.setAll(initialState, res);
			},
		}),
	}),
});

export const { useGetPizzaProductsQuery } = apiPizzaProductSlice;

export const selectPizzaProductsResult = apiPizzaProductSlice.endpoints.getPizzaProducts.select();
const selectPizzaProductsData = createSelector(
	selectPizzaProductsResult,
	(result) => result.data ?? initialState
);

export const { selectAll: selectAllPizzas, selectById: selectPizzaById } =
	pizzaProductsAdapter.getSelectors(selectPizzaProductsData);

export const selectFilteredAndSortedPizzas = createSelector(
	[
		selectAllPizzas,
		(_, params: { filter: PicklistItem; sorting: SortingPizzasValues }) => params.filter,
		(_, params: { filter: PicklistItem; sorting: SortingPizzasValues }) => params.sorting,
	],
	(pizzas, filter, sorting) => {
		const filtered = filterPizzas(pizzas, filter.value);
		const sorted = sortPizzas(filtered, sorting);

		return sorted;
	}
);
