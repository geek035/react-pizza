import { useEffect, useState } from 'react';

import { AppFilterGroup } from '@components/ui/AppFilterGroup';

import { PicklistAttributesIds, PicklistItem, useGetPicklistQuery } from '@api/picklist';
import { FILTER_ALL_ID, FILTER_ALL_VALUE } from '@api/pizzaProduct/utils';

type HomeFilterToolProps = {
	filter: PicklistItem;
	onFilterChange: (value: PicklistItem) => void;
};

export const HomeFilterTool = ({ filter, onFilterChange }: HomeFilterToolProps) => {
	const {
		data: pizzaTypes,
		isLoading,
		isSuccess,
	} = useGetPicklistQuery(PicklistAttributesIds.Types);

	const filtersValues = [{ id: FILTER_ALL_ID, value: FILTER_ALL_VALUE, name: 'Все' }];

	isSuccess && filtersValues.push(...pizzaTypes);

	return (
		<AppFilterGroup
			onChange={(value) => onFilterChange(value)}
			filters={filtersValues}
			activeIndex={filtersValues.findIndex((item) => item.value === filter.value)}
		></AppFilterGroup>
	);
};
