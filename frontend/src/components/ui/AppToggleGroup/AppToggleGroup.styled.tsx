import styled from 'styled-components';

export const StyledToggleGroup = styled.ul`
	display: flex;
	flex-wrap: wrap;
	gap: 6px;

	width: 100%;

	@media screen and (min-width: 760px) {
		flex-wrap: nowrap;
	}
`;

export const StyledToggleGroupRow = styled.li`
	width: 100%;
`;
