import styled from 'styled-components';

import screenBreackpoints from '@utils/styles/screnn-sizes';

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
		margin: 50px;
	}
`;
