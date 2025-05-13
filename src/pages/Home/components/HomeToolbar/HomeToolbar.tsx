import { StyledSelectedSorting, StyledSortingLabel, StyledToolbar } from './HomeToolbar.styled';
import { Picklist } from '@api/models';
import { useState } from 'react';

import { AppDropDownMenu } from '@components/ui/AppDropDownMenu';
import { AppFilterGroup } from '@components/ui/AppFilterGroup';

const sortingItems = ['популярности', 'по цене', 'по алфавиту'];

export type HomeToolbarProps = {
	filtersValues: Picklist[];
	onFilterValueChange: (value: number) => void;
};

export const HomeToolbar = ({ filtersValues, onFilterValueChange }: HomeToolbarProps) => {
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
			<AppDropDownMenu open={true} items={sortingItems}>
				<StyledSortingLabel>Сортировка по:</StyledSortingLabel>
				<StyledSelectedSorting>{sortingItems[0]}</StyledSelectedSorting>
			</AppDropDownMenu>
		</StyledToolbar>
	);
};
