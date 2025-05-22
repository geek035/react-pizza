import { usePizzaProductsContext } from '../../../../context/PzzaProductsContext';
import { HomeFilterTool } from './HomeFilterTool';
import { HomeSortingTool } from './HomeSortingTool';
import {
	StyledHomeHeader,
	StyledHomeToolbar,
	StyledHomeToolbarWrapper,
} from './HomeToolbar.styled';
import { useState } from 'react';

import { FILTER_ALL_ID, FILTER_ALL_VALUE, SortingPizzasValues } from '@pages/Home/utils';

import { Picklist } from '@api/models';

export const HomeToolbar = () => {
	const [filter, setFilterValue] = useState({
		id: FILTER_ALL_ID,
		value: FILTER_ALL_VALUE,
		name: 'Все',
	});
	const [sorting, setSorting] = useState(SortingPizzasValues.Populariry as string);
	const pizzaMenuState = usePizzaProductsContext();

	function handleFilterValueChange(filterValue: Picklist) {
		pizzaMenuState.dispatch({ type: 'filter', filter: filterValue.value });
		setFilterValue(filterValue);
	}

	function handleSortingValueChange(sortingValue: string) {
		pizzaMenuState.dispatch({ type: 'sort', sorting: sortingValue });
		setSorting(sortingValue);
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
