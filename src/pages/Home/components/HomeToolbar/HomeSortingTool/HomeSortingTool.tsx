import { StyledHomeSelectedSorting, StyledHomeSortingLabel } from './HomeSortingTool.styled';

import { SortingPizzasValues } from '@app/slices/pizzaProductsSlice/utils';

import { AppDropDownMenu } from '@components/ui/AppDropDownMenu';

type HomeSortingToolProps = {
	sorting: string;
	onSortingChange: (value: string) => void;
};

const sortingItems = [
	SortingPizzasValues.Populariry,
	SortingPizzasValues.Price,
	SortingPizzasValues.Alphabet,
];

export const HomeSortingTool = ({ sorting, onSortingChange }: HomeSortingToolProps) => {
	return (
		<AppDropDownMenu
			selected={sorting}
			items={sortingItems}
			onSelect={(item) => onSortingChange(item)}
		>
			<StyledHomeSortingLabel>Сортировка по:</StyledHomeSortingLabel>
			<StyledHomeSelectedSorting>{sorting}</StyledHomeSelectedSorting>
		</AppDropDownMenu>
	);
};
