import { pizzaProductsSlice } from './slices/pizzaProductsSlice';
import { userCartSlice } from './slices/userCartSlice';
import { Action, ThunkAction, configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
	reducer: {
		pizzaProducts: pizzaProductsSlice.reducer,
		userCart: userCartSlice.reducer,
	},
});

export type AppStore = typeof store;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
export type AppThunk<ThunkReturnType = void> = ThunkAction<
	ThunkReturnType,
	RootState,
	unknown,
	Action
>;
