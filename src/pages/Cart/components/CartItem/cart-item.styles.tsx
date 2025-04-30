import styled from 'styled-components';

import screenBreackpoints from '@utils/styles/screnn-sizes';

export const StyledCartItemWrapper = styled.li`
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	align-items: center;

	@media screen and (min-width: ${screenBreackpoints.md}) {
		gap: 68px;
	}
`;

export const StyledCartItemToolWrapper = styled.div`
	display: flex;
	align-items: center;
	flex-grow: 1;
	justify-content: center;
	gap: 16px;

	@media screen and (min-width: ${screenBreackpoints.md}) {
		justify-content: space-between;
	}
`;

export const StyledCartItemPrice = styled.p`
	font-size: 22px;
	font-weight: 700;
`;

export const StyledCartItemClearButton = styled.button`
	width: 32px;
	height: 32px;
	border-radius: 50%;
	border: 2px solid #d7d7d7;
`;
