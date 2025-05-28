import { addUserCartAsync, getUserCartAsync } from '../asyncThunks';
import { UserCartState } from '../userCartSlice';
import { ActionReducerMapBuilder } from '@reduxjs/toolkit';

export const getUserCartCases = (builder: ActionReducerMapBuilder<UserCartState>) => {
	builder.addCase(getUserCartAsync.pending, (state) => {
		state.status.get = 'loading';
	});
	builder.addCase(getUserCartAsync.fulfilled, (state, action) => {
		state.status.get = 'succeeded';
		state.list = action.payload;
	});
	builder.addCase(getUserCartAsync.rejected, (state, action) => {
		state.status.get = 'failed';
	});
};
