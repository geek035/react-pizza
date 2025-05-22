import styled from 'styled-components';

import { screenBreackpoints } from '@app/styles/constants';

export const StyledAppWrapper = styled.div`
	width: 100%;
	background-color: ${({ theme }) => theme.solidColors.white};

	display: flex;
	flex-direction: column;

	@media screen and (min-width: ${screenBreackpoints.md}) {
		margin: 20px;
		border-radius: 10px;
		box-shadow: 0px 15px 20px 0px #00000008;
	}

	@media screen and (min-width: ${screenBreackpoints.lg}) {
		max-width: 1340px;
		margin: 50px;
	}
`;
