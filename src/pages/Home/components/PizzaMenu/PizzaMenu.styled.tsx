import styled from 'styled-components';

import { screenBreackpoints } from '@app/styles/constants';

export const StyledPizzaMenuList = styled.ul`
	margin-top: 35px;

	display: flex;

	flex-wrap: wrap;
	gap: 35px;
	row-gap: 65px;
	justify-content: space-around;

	@media screen and (min-width: ${screenBreackpoints.xl}) {
		justify-content: start;
	}
`;

export const StyledWrapper = styled.div`
	margin-top: 32px;
	position: relative;
	width: 100%;
`;
