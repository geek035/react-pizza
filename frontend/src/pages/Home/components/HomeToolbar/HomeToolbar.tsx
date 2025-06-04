import { HomeFilterTool } from './HomeFilterTool';
import { HomeSortingTool } from './HomeSortingTool';
import {
	StyledHomeHeader,
	StyledHomeToolbar,
	StyledHomeToolbarWrapper,
} from './HomeToolbar.styled';

import { ToolbarParameters } from '@pages/Home/hooks';

import { PicklistItem } from '@api/picklist';
import { SortingPizzasValues } from '@api/pizzaProduct';

type HomeToolbarProps = {
	params: ToolbarParameters;
	onChangeParameters: (params: ToolbarParameters) => void;
};

export const HomeToolbar = ({ params, onChangeParameters }: HomeToolbarProps) => {
	function handleFilterValueChange(value: PicklistItem) {
		onChangeParameters({ ...params, filter: value });
	}

	function handleSortingValueChange(value: string) {
		onChangeParameters({ ...params, sorting: value as SortingPizzasValues });
	}

	return (
		<StyledHomeToolbarWrapper>
			<StyledHomeToolbar>
				<HomeFilterTool filter={params.filter} onFilterChange={handleFilterValueChange} />
				<HomeSortingTool sorting={params.sorting} onSortingChange={handleSortingValueChange} />
			</StyledHomeToolbar>

			<StyledHomeHeader>{params.filter.name} пиццы</StyledHomeHeader>
		</StyledHomeToolbarWrapper>
	);
};
