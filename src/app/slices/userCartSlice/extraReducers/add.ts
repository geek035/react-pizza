import { addUserCartAsync } from '../asyncThunks';
import { UserCartState } from '../userCartSlice';
import { ActionReducerMapBuilder } from '@reduxjs/toolkit';

export const addUserCartCases = (builder: ActionReducerMapBuilder<UserCartState>) => {
	builder.addCase(addUserCartAsync.pending, (state) => {
		state.status.add = 'loading';
	});
	builder.addCase(addUserCartAsync.fulfilled, (state, action) => {
		state.status.add = 'succeeded';
		state.list = action.payload;
	});
	builder.addCase(addUserCartAsync.rejected, (state, action) => {
		state.status.add = 'failed';
	});
};
