import { payUserCartAsync } from '../asyncThunks';
import { UserCartState } from '../userCartSlice';
import { ActionReducerMapBuilder } from '@reduxjs/toolkit';

export const payUserCartCases = (builder: ActionReducerMapBuilder<UserCartState>) => {
	builder.addCase(payUserCartAsync.pending, (state) => {
		state.status.pay = 'loading';
	});
	builder.addCase(payUserCartAsync.fulfilled, (state, action) => {
		state.status.pay = 'succeeded';
		state.list = [];
	});
	builder.addCase(payUserCartAsync.rejected, (state, action) => {
		state.status.pay = 'failed';
	});
};
