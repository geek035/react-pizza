import { SortingPizzasValues, filterPizzas, sortPizzas } from './utils';
import { PayloadAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { RootState } from '@app/store';

import { PizzaMenuProduct, getPizzaMenuProducts } from '@api/PizzaService';

export type PizzaProductsState = {
	filtered: PizzaMenuProduct[];
	list: PizzaMenuProduct[];
	status: 'idle' | 'loading' | 'succeeded' | 'failed';
};

const initialState: PizzaProductsState = {
	filtered: [],
	list: [],
	status: 'idle',
};

export const selectProductsList = (state: RootState) => state.pizzaProducts.list;
export const selectFilteredProductsList = (state: RootState) => state.pizzaProducts.filtered;
export const selectProductsListStatus = (state: RootState) => state.pizzaProducts.status;

export const updatePizzaProductsAsync = createAsyncThunk(
	'pizzaProducts/updateProducts',
	async () => {
		const response = await getPizzaMenuProducts();

		return response;
	}
);

export const pizzaProductsSlice = createSlice({
	name: 'pizzaProducts',
	initialState,
	reducers: {
		filterProducts: (state, action: PayloadAction<number>) => {
			state.filtered = filterPizzas(state.list, action.payload);
		},
		sortProducts: (state, action: PayloadAction<SortingPizzasValues>) => {
			state.filtered = sortPizzas(state.list, action.payload);
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(updatePizzaProductsAsync.pending, (state) => {
				state.status = 'loading';
			})
			.addCase(updatePizzaProductsAsync.fulfilled, (state, action) => {
				state.list = action.payload;
				state.filtered = action.payload;
				state.status = 'succeeded';
			})
			.addCase(updatePizzaProductsAsync.rejected, (state, action) => {
				state.list = [];
				state.filtered = [];
				state.status = 'failed';
			});
	},
});

export const { filterProducts, sortProducts } = pizzaProductsSlice.actions;

export default pizzaProductsSlice.reducer;
