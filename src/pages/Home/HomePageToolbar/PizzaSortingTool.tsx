import styled, { css } from 'styled-components';

import AppDropDownMenu, { AppDropDownMenuProps } from '@components/ui/AppDropDownMenu';

const SortingLabel = styled.span`
	font-size: 14px;
	font-weight: 700;
`;

const SelectedSorting = styled.span`
	margin-left: 8px;
	font-size: 14px;
	${({ theme }) => css`
		color: ${theme.colorsThemes.primary.default};
		border-bottom: 1px dotted ${theme.colorsThemes.primary.default};
	`}
`;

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
