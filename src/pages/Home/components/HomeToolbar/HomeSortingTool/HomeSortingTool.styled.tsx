import styled, { css } from 'styled-components';

export const StyledHomeSortingLabel = styled.span`
	font-size: 14px;
	font-weight: 700;
`;

export const StyledHomeSelectedSorting = styled.span`
	margin-left: 8px;
	font-size: 14px;
	${({ theme }) => css`
		border-bottom: 1px dotted ${theme.colorsThemes.primary.default};
		color: ${theme.colorsThemes.primary.default};
	`}
`;
