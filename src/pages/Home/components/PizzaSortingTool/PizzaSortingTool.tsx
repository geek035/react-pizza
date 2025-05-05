import { StyledSelectedSorting, StyledSortingLabel } from './PizzaSortingTool.styled';

import { AppDropDownMenu, AppDropDownMenuProps } from '@components/ui/AppDropDownMenu';

export type PizzaSortingToolProps = Omit<AppDropDownMenuProps, 'children'>;

export const PizzaSortingTool = ({ open, items }: PizzaSortingToolProps) => {
	const selectedSorting = items[0];

	return (
		<AppDropDownMenu open={open} items={items}>
			<StyledSortingLabel>Сортировка по:</StyledSortingLabel>
			<StyledSelectedSorting>{selectedSorting}</StyledSelectedSorting>
		</AppDropDownMenu>
	);
};
