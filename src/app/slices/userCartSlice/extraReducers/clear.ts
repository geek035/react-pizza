import { clearUserCartAsync } from '../asyncThunks';
import { UserCartState } from '../userCartSlice';
import { ActionReducerMapBuilder } from '@reduxjs/toolkit';

export const clearUserCartCases = (builder: ActionReducerMapBuilder<UserCartState>) => {
	builder.addCase(clearUserCartAsync.pending, (state) => {
		state.status.clear = 'loading';
	});
	builder.addCase(clearUserCartAsync.fulfilled, (state, action) => {
		state.status.clear = 'succeeded';
		state.list = action.payload;
	});
	builder.addCase(clearUserCartAsync.rejected, (state, action) => {
		state.status.clear = 'failed';
	});
};
