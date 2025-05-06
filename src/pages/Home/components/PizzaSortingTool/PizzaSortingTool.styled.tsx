import styled, { css } from 'styled-components';

export const StyledSortingLabel = styled.span`
	font-size: 14px;
	font-weight: 700;
`;

export const StyledSelectedSorting = styled.span`
	margin-left: 8px;
	font-size: 14px;
	${({ theme }) => css`
		color: ${theme.colorsThemes.primary.default};
		border-bottom: 1px dotted ${theme.colorsThemes.primary.default};
	`}
`;
