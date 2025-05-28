import { HomeFilterTool } from './HomeFilterTool';
import { HomeSortingTool } from './HomeSortingTool';
import {
	StyledHomeHeader,
	StyledHomeToolbar,
	StyledHomeToolbarWrapper,
} from './HomeToolbar.styled';
import { useState } from 'react';

import { useAppDispatch } from '@app/hooks';
import { filterProducts, sortProducts } from '@app/slices/pizzaProductsSlice';
import {
	FILTER_ALL_ID,
	FILTER_ALL_VALUE,
	SortingPizzasValues,
} from '@app/slices/pizzaProductsSlice/utils';

import { Picklist } from '@api/models';

export const HomeToolbar = () => {
	const dispatch = useAppDispatch();
	const [sorting, setSorting] = useState(SortingPizzasValues.Populariry);
	const [filter, setFilterValue] = useState({
		id: FILTER_ALL_ID,
		value: FILTER_ALL_VALUE,
		name: 'Все',
	});

	function handleFilterValueChange(filterValue: Picklist) {
		setFilterValue(filterValue);
		dispatch(filterProducts(filterValue.value));
	}

	function handleSortingValueChange(sortingValue: SortingPizzasValues) {
		setSorting(sortingValue);
		dispatch(sortProducts(sortingValue));
	}

	return (
		<StyledHomeToolbarWrapper>
			<StyledHomeToolbar>
				<HomeFilterTool filter={filter} onFilterChange={handleFilterValueChange} />
				<HomeSortingTool sorting={sorting} onSortingChange={handleSortingValueChange} />
			</StyledHomeToolbar>

			<StyledHomeHeader>{filter.name} пиццы</StyledHomeHeader>
		</StyledHomeToolbarWrapper>
	);
};
