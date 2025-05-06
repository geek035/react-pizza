import { screenBreackpoints } from '@styles/constants';
import styled from 'styled-components';

export const StyledHomeWrapper = styled.main`
	width: 100%;

	padding: 8px;

	@media screen and (min-width: ${screenBreackpoints.md}) {
		padding: 16px;
	}

	@media screen and (min-width: ${screenBreackpoints.lg}) {
		padding: 40px 67px 96px 67px;
	}
`;
