import { PicklistAttributesIds } from './PicklistAttributesIds.enum';
import type { PicklistItem } from './PicklistItem';

import { apiSlice } from '@app/slices/apiSlice';

export { PicklistAttributesIds };
export type { PicklistItem };

export const apiPicklistSlice = apiSlice.injectEndpoints({
	endpoints: (builder) => ({
		getPicklist: builder.query<PicklistItem[], PicklistAttributesIds>({
			query: (attributeId) => `picklist/${attributeId}`,
		}),
	}),
});

export const { useGetPicklistQuery } = apiPicklistSlice;
