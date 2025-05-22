import styled from 'styled-components';

import { screenBreackpoints } from '@app/styles/constants';

export const HomeStyled = styled.main`
	width: 100%;

	padding: 8px;

	@media screen and (min-width: ${screenBreackpoints.md}) {
		padding: 16px;
	}

	@media screen and (min-width: ${screenBreackpoints.lg}) {
		padding: 40px 48px 96px 67px;
	}
`;
