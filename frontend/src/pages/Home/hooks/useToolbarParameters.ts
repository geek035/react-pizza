import { Dispatch, SetStateAction, useState } from 'react';

import { PicklistItem } from '@api/picklist';
import { FILTER_ALL_ID, FILTER_ALL_VALUE, SortingPizzasValues } from '@api/pizzaProduct';

export type ToolbarParameters = {
	filter: PicklistItem;
	sorting: SortingPizzasValues;
};

export const useToolbarParameters = (): [
	ToolbarParameters,
	Dispatch<SetStateAction<ToolbarParameters>>,
] => {
	const [sorting, setSorting] = useState(SortingPizzasValues.Populariry);
	const [filter, setFilterValue] = useState({
		id: FILTER_ALL_ID,
		value: FILTER_ALL_VALUE,
		name: 'Все',
	});

	const setToolbarParameters = ({ sorting, filter }: ToolbarParameters) => {
		setSorting(sorting);
		setFilterValue(filter);
	};

	return [{ sorting, filter }, setToolbarParameters];
};
