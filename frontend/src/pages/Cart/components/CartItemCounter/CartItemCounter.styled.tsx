import styled, { css } from 'styled-components';

export const StyledCartItemCounterWrapper = styled.div`
	display: flex;
	gap: 12px;
`;

export const StyledCartItemCounterButton = styled.button`
	width: 35px;
	height: 35px;

	border-radius: 50%;
	transform: border-color 0.5s ease-out;

	${({ theme }) => css`
		border: 1px solid ${theme.colorsThemes.secondary.default};
		colro: ${theme.colorsThemes.secondary.default};

		&:hover {
			border-color: ${theme.colorsThemes.secondary.default};
		}
	`}
`;

export const StyledCartItemCounterNumber = styled.p`
	display: flex;
	align-items: center;

	font-size: 22px;
	font-weight: 700;
`;
