import { addUserCartCases, clearUserCartCases, payUserCartCases } from './extraReducers';
import { getUserCartCases } from './extraReducers/get';
import { createSlice } from '@reduxjs/toolkit';

import { RootState } from '@app/store';

import { UserCart } from '@api/CartService';

type Status = 'idle' | 'loading' | 'succeeded' | 'failed';

export type UserCartState = {
	list: UserCart[];
	status: {
		add: Status;
		clear: Status;
		pay: Status;
		get: Status;
	};
};

const initialState: UserCartState = {
	list: [],
	status: {
		add: 'idle',
		clear: 'idle',
		pay: 'idle',
		get: 'idle',
	},
};

export const selectUserCartList = (state: RootState) => state.userCart.list;
export const selectUserCartStatus = (state: RootState) => state.userCart.status;

export const userCartSlice = createSlice({
	name: 'cart',
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		getUserCartCases(builder);
		addUserCartCases(builder);
		clearUserCartCases(builder);
		payUserCartCases(builder);
	},
});

export default userCartSlice.reducer;
