import { StyledSelectedSorting, StyledSortingLabel, StyledToolbar } from './HomeToolbar.styled';
import { Picklist } from '@api/models';
import { useState } from 'react';

import { SortingPizzasValues } from '@pages/Home/lib';

import { AppDropDownMenu } from '@components/ui/AppDropDownMenu';
import { AppFilterGroup } from '@components/ui/AppFilterGroup';

const sortingItems = [
	SortingPizzasValues.Populariry,
	SortingPizzasValues.Price,
	SortingPizzasValues.Alphabet,
];

export type HomeToolbarProps = {
	filtersValues: Picklist[];
	sortValue: string;
	onFilterValueChange: (value: number) => void;
	onSortingValueChange: (value: string) => void;
};

export const HomeToolbar = ({
	filtersValues,
	sortValue,
	onFilterValueChange,
	onSortingValueChange,
}: HomeToolbarProps) => {
	const [activeIndex, setActiveIndex] = useState(0);

	function handleFilterGroupChange(value: number, index: number) {
		setActiveIndex(index);
		onFilterValueChange(value);
	}

	return (
		<StyledToolbar>
			<AppFilterGroup
				onChange={(value, index) => handleFilterGroupChange(value, index)}
				filters={filtersValues}
				activeIndex={activeIndex}
			></AppFilterGroup>
			<AppDropDownMenu
				selected={sortValue}
				items={sortingItems}
				onSelect={(item) => onSortingValueChange(item)}
			>
				<StyledSortingLabel>Сортировка по:</StyledSortingLabel>
				<StyledSelectedSorting>{sortValue}</StyledSelectedSorting>
			</AppDropDownMenu>
		</StyledToolbar>
	);
};
