import styled from 'styled-components';

import screenBreackpoints from '@utils/styles/screnn-sizes';

export const AppWrapper = styled.div`
	width: 100%;
	background-color: ${({ theme }) => theme.solidColors.white};

	display: flex;
	flex-direction: column;
	gap: 10px;

	padding: 8px;

	@media screen and (min-width: ${screenBreackpoints.md}) {
		margin: 20px;
		gap: 30px;
		padding: 16px;
		border-radius: 10px;
		box-shadow: 0px 15px 20px 0px #00000008;
	}

	@media screen and (min-width: ${screenBreackpoints.lg}) {
		gap: 40px;
		margin: 50px;
		padding: 49px 67px 96px 67px;
	}
`;
