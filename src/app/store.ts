import { userCartSlice } from './slices/userCartSlice';
import { Action, ThunkAction, configureStore } from '@reduxjs/toolkit';

import pizzaProductsReducer from '@pages/Home/pizzaProductsSlice';

export const store = configureStore({
	reducer: {
		pizzaProducts: pizzaProductsReducer,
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
