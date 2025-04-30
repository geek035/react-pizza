import { StyledSelectedSorting, StyledSortingLabel } from './pizza-sorting-tool.styles';

import AppDropDownMenu, {
	AppDropDownMenuProps,
} from '@components/ui/AppDropDownMenu/AppDropDownMenu';

type PizzaSortingTool = Omit<AppDropDownMenuProps, 'children'>;

const PizzaSortingTool = ({ open, items }: PizzaSortingTool) => {
	const selectedSorting = items[0];

	return (
		<AppDropDownMenu open={open} items={items}>
			<StyledSortingLabel>Сортировка по:</StyledSortingLabel>
			<StyledSelectedSorting>{selectedSorting}</StyledSelectedSorting>
		</AppDropDownMenu>
	);
};

export default PizzaSortingTool;
