import CanIcon from '@assets/icons/can.svg';
import ShoppingCartIcon from '@assets/icons/shopping-cart-icon.svg';
import styled from 'styled-components';

import screenBreackpoints from '@utils/styles/screnn-sizes';

export const StyledCartTitle = styled.div`
	display: flex;
	justify-content: space-between;

	width: 100%;
	padding-bottom: 30px;
	border-bottom: solid 1px #f4f4f4;
`;

export const StyledCartHeader = styled.h2`
	display: flex;
	gap: 17px;

	align-items: center;
	font-size: 32px;
	font-weight: 700;
`;

export const StyledCartToolButton = styled.button`
	color: #b6b6b6;
	display: flex;
	align-items: center;
	gap: 7px;
`;

export const StyledShoppingCartIcon = styled(ShoppingCartIcon)`
	display: none;

	@media screen and (min-width: ${screenBreackpoints.md}) {
		display: inline-block;
	}
`;

export const StyledCanIcon = styled(CanIcon)`
	display: none;

	@media screen and (min-width: ${screenBreackpoints.md}) {
		display: inline-block;
	}
`;
