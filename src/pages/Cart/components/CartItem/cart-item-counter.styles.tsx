import styled, { css } from 'styled-components';

export const CartItemCounterWrapper = styled.div`
	display: flex;
	gap: 12px;
`;

export const CartItemCounterButton = styled.button`
	width: 35px;
	height: 35px;

	border-radius: 50%;
	transfrom: border-color 0.5s ease-out;

	${({ theme }) => css`
		border: 1px solid ${theme.colorsThemes.secondary.default};
		colro: ${theme.colorsThemes.secondary.default};

		&:hover {
			border-color: ${theme.colorsThemes.secondary.default};
		}
	`}
`;

export const CartItemCounterNumber = styled.p`
	display: flex;
	align-items: center;

	font-size: 22px;
	font-weight: 700;
`;
