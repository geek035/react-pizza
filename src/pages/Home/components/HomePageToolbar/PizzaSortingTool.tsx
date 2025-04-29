import { SelectedSorting, SortingLabel } from './pizza-sorting-tool.styles';

import AppDropDownMenu, {
	AppDropDownMenuProps,
} from '@components/ui/AppDropDownMenu/AppDropDownMenu';

type PizzaSortingTool = Omit<AppDropDownMenuProps, 'children'>;

const PizzaSortingTool = ({ open, items }: PizzaSortingTool) => {
	const selectedSorting = items[0];

	return (
		<AppDropDownMenu open={open} items={items}>
			<SortingLabel>Сортировка по:</SortingLabel>
			<SelectedSorting>{selectedSorting}</SelectedSorting>
		</AppDropDownMenu>
	);
};

export default PizzaSortingTool;
