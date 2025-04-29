import styled from 'styled-components';

export const CartGeneralInfoWrapper = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;
`;

export const CartGeneralInfoText = styled.p`
	font-size: 22px;
`;

export const CartQuantityStyled = styled.span`
	font-weight: 700;
`;

export const CartPriceStyled = styled.span`
	font-weight: 700;
	color: ${({ theme }) => theme.colorsThemes.primary.default};
`;
