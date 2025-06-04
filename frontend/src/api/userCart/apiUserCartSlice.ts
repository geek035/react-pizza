import type { UserCartItem } from './UserCartItem';
import type { UserCartItemClear } from './UserCartItemClear';
import type { UserCartItemIn } from './UserCartItemIn';
import { createSelector } from '@reduxjs/toolkit';

import { apiSlice } from '@app/slices/apiSlice';

export type { UserCartItem };
export type { UserCartItemIn };
export type { UserCartItemClear };

export const USER_ID = 1;

export const apiGetUserCartSlice = apiSlice.injectEndpoints({
	endpoints: (builder) => ({
		getUserCart: builder.query<Array<UserCartItem>, number>({
			query: (userId) => `userCart/${userId}`,
			providesTags: ['UserCart'],
		}),
		addUserCart: builder.mutation<Array<UserCartItem>, UserCartItemIn>({
			query: ({ userId, ...body }) => ({
				url: `/userCart/${userId}`,
				method: 'PATCH',
				body,
			}),
			invalidatesTags: ['UserCart'],
		}),
		clearUserCart: builder.mutation<Array<UserCartItem>, UserCartItemClear>({
			query: ({ userId, ...body }) => ({
				url: `userCart/${userId}/clear`,
				method: 'PATCH',
				body,
			}),
			invalidatesTags: ['UserCart'],
		}),
	}),
});

export const { useGetUserCartQuery } = apiGetUserCartSlice;
export const { useAddUserCartMutation } = apiGetUserCartSlice;
export const { useClearUserCartMutation } = apiGetUserCartSlice;

export const selectUserCartResult = apiGetUserCartSlice.endpoints.getUserCart.select(USER_ID);
const selectUserCartData = createSelector(selectUserCartResult, (result) => result.data ?? []);

export const selectUserCartLength = createSelector([selectUserCartData], (cart) => cart.length);
